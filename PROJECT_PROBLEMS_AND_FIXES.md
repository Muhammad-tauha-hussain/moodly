# MindProject — Problems & How to Fix Them

---

## BACKEND ISSUES

---

### 1. CRITICAL — MoodLog model vs moodController type mismatch

**File:** `backend/models/MoodLog.js` vs `backend/controllers/moodController.js`

**Problem:**
The model defines `mood` as `{ type: Number, min: 1, max: 10 }` (a numeric score),
but the controller validates it as a string like `"happy"`, `"sad"`, `"anxious"` etc.
These two are completely out of sync. Every mood creation call will either fail validation
or save garbage data.

**Fix:**
Decide on one approach and align both files.

Option A — String-based moods (recommended, matches frontend):
```js
// MoodLog.js
mood: {
  type: String,
  enum: ["happy", "sad", "anxious", "angry", "calm", "excited", "depressed", "neutral"],
  required: true
},
intensity: { type: Number, min: 1, max: 10, default: 5 },
```

Option B — Numeric score only: remove the string validation from the controller.

---

### 2. CRITICAL — Goal model vs goalController field mismatch

**File:** `backend/models/Goal.js` vs `backend/controllers/goalController.js`

**Problem:**
The model has `completed: Boolean` but the controller reads/writes `isCompleted`.
This means `isCompleted` is never actually saved to the database — it silently does nothing.

**Fix:**
```js
// Goal.js — rename the field
isCompleted: { type: Boolean, default: false },
targetDate: { type: Date },
category: { type: String, default: "general" },
```

---

### 3. CRITICAL — JournalEntry model vs journalController mismatch

**File:** `backend/models/JourneyModel.js` vs `backend/controllers/journalController.js`

**Problem:**
- The model does NOT have a `wordCount` field, but the controller saves `wordCount` on create/update.
- The model's `moodTag` enum uses capitalized strings (`"Happy"`, `"Sad"`) but the controller
  passes whatever the frontend sends (emojis like `"😊"` from JournalEditor.jsx).
  This will cause Mongoose validation errors on every journal save.

**Fix:**
```js
// JourneyModel.js
wordCount: { type: Number, default: 0 },
moodTag: { type: String }, // remove the enum restriction, or align it with what frontend sends
```

---

### 4. HIGH — authRoute.js has mismatched endpoint paths vs api.js

**File:** `backend/routes/authRoute.js` vs `frontend/src/services/api.js`

**Problem:**
- Backend exposes `PUT /api/auth/me` for profile update
- Frontend calls `PUT /api/auth/profile`
- Backend exposes `PUT /api/auth/change-password`
- Frontend calls `PUT /api/auth/password`

These mismatches mean profile update and password change will always return 404.

**Fix — Option A (fix the backend routes to match frontend):**
```js
// authRoute.js
router.put("/profile", protect, updateProfile);
router.put("/password", protect, updatePassword);
```

**Fix — Option B (fix the frontend api.js to match backend):**
```js
updateProfile: (data) => api.put("/auth/me", data),
updatePassword: (data) => api.put("/auth/change-password", data),
```
Pick one and be consistent.

---

### 5. HIGH — moodRoute.js: `/stats` route will be shadowed by `/:id`

**File:** `backend/routes/moodRoute.js`

**Problem:**
```js
router.get("/stats", getMoodStats);  // defined AFTER router.route("/")
router.route("/:id").get(getMoodById)
```
In Express, `GET /api/mood/stats` will match `/:id` with `id = "stats"` before it reaches
the stats handler, causing a CastError (invalid ObjectId).

**Fix:** Move the stats route BEFORE the `/:id` route:
```js
router.route("/").get(getMoods).post(createMood);
router.get("/stats", getMoodStats);   // must be before /:id
router.route("/:id").get(getMoodById).put(updateMood).delete(deleteMood);
```

---

### 6. HIGH — deleteAccount does not clean up related data

**File:** `backend/controllers/authController.js` — `deleteAccount`

**Problem:**
When a user deletes their account, all their MoodLogs, Journals, Goals, Reminders, and Posts
remain in the database as orphaned documents. This is a data leak and wastes storage.

**Fix:**
```js
import MoodLog from "../models/MoodLog.js";
import JournalEntry from "../models/JourneyModel.js";
import Goal from "../models/Goal.js";
import Reminder from "../models/Reminder.js";

export const deleteAccount = async (req, res) => {
  try {
    const userId = req.user._id;
    await Promise.all([
      MoodLog.deleteMany({ userId }),
      JournalEntry.deleteMany({ userId }),
      Goal.deleteMany({ userId }),
      Reminder.deleteMany({ userId }),
      User.findByIdAndDelete(userId),
    ]);
    res.json({ message: "Account deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete account." });
  }
};
```

---

### 7. HIGH — No input validation on ObjectId params (CastError risk)

**File:** All controllers that use `req.params.id`

**Problem:**
If someone sends `GET /api/mood/not-a-valid-id`, Mongoose throws an unhandled CastError
which leaks stack traces. None of the controllers validate that `req.params.id` is a valid
MongoDB ObjectId before querying.

**Fix:** Add a reusable middleware or inline check:
```js
import mongoose from "mongoose";

// At the top of each controller action that uses req.params.id:
if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
  return res.status(400).json({ message: "Invalid ID format." });
}
```
Or create a middleware `validateObjectId.js` and apply it to all `/:id` routes.

---

### 8. MEDIUM — adminController is nearly empty and has no auth protection

**File:** `backend/controllers/adminController.js` + `backend/routes/adminRoute.js`

**Problem:**
- The admin controller only has `getAllUsers` — no ban, delete user, or moderation features.
- More importantly, check if the admin route actually applies `protect` + admin role middleware.
  If not, any unauthenticated user can list all users.

**Fix:**
```js
// adminRoute.js — make sure both middlewares are applied
import protect from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

router.get("/users", protect, adminOnly, getAllUsers);
```

---

### 9. MEDIUM — Password strength validation is too weak

**File:** `backend/controllers/authController.js` — `isStrongPassword`

**Problem:**
```js
const isStrongPassword = (password) => password.length >= 8;
```
Only checks length. A password like `"aaaaaaaa"` passes. For a mental health app
storing sensitive personal data, this is insufficient.

**Fix:**
```js
const isStrongPassword = (password) =>
  password.length >= 8 &&
  /[A-Z]/.test(password) &&
  /[0-9]/.test(password);
```

---

### 10. MEDIUM — No mongoose index on userId fields

**File:** All models (`MoodLog.js`, `JourneyModel.js`, `Goal.js`, `Reminder.js`)

**Problem:**
Every query filters by `userId` but there's no index on that field. As data grows,
queries will do full collection scans and become very slow.

**Fix:** Add index to each model:
```js
// In each schema
userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
```

---

### 11. LOW — `cookie-parser` is installed but never used

**File:** `backend/package.json` + `backend/server.js`

**Problem:**
`cookie-parser` is in dependencies but never imported or used in server.js.
JWT is stored in localStorage (not cookies), so this is dead weight.

**Fix:** Either remove it from package.json, or switch to httpOnly cookies for JWT
(which is actually more secure than localStorage).

---

### 12. LOW — `validate.js` middleware and `validationMiddleware.js` are unused

**File:** `backend/middleware/validate.js` + `backend/middleware/validationMiddleware.js`

**Problem:**
These files exist but are never imported in any route. All validation is done manually
inside controllers. This is inconsistent and the files are dead code.

**Fix:** Either delete them, or actually use `express-validator` rules in routes
and call `validate` middleware consistently.

---

## FRONTEND ISSUES

---

### 13. CRITICAL — MoodQuickLog sends `intensity` field that backend doesn't accept

**File:** `frontend/src/components/common/MoodQuickLog.jsx`

**Problem:**
```js
await addMood({ mood: selectedMood.value, note: note.trim(), intensity });
```
The backend `createMood` controller only accepts `mood`, `note`, `triggers`, `activities`.
The `intensity` field is silently ignored. If you want intensity saved, the backend model
and controller both need to support it.

**Fix:** Add `intensity` to the MoodLog model and controller, or remove it from the frontend form.

---

### 14. HIGH — JournalEditor sends emoji as moodTag but backend expects specific strings

**File:** `frontend/src/components/journal/JournalEditor.jsx`

**Problem:**
The editor lets users pick emojis (`😊`, `😌`, `😢`...) and saves them as `moodTag`.
But the backend model has an enum: `["Happy","Sad","Angry","Neutral","Excited","Anxious"]`.
Sending `"😊"` will fail Mongoose validation and the journal will never save.

**Fix:** Either:
- Change the frontend to use a dropdown with the actual enum values, or
- Remove the enum from the model and allow any string (see fix #3 above)

---

### 15. HIGH — useEffect missing dependency arrays (stale closure / infinite loop risk)

**File:** `frontend/src/pages/Dashboard.jsx`, `MoodTracker.jsx`, `Journal.jsx`

**Problem:**
```js
useEffect(() => {
  fetchMoods({ limit: 10 });
  fetchJournals({ limit: 5 });
  fetchMoodStats();
}, []); // ESLint will warn: fetchMoods etc. are missing from deps
```
The functions from `useApp` are wrapped in `useCallback` so this is safe for now,
but it's still a lint warning and a bad habit. If the callbacks ever change, the effect
won't re-run.

**Fix:**
```js
useEffect(() => {
  fetchMoods({ limit: 10 });
  fetchJournals({ limit: 5 });
  fetchMoodStats();
}, [fetchMoods, fetchJournals, fetchMoodStats]);
```

---

### 16. HIGH — AppContext does not call clearAppState on logout

**File:** `frontend/src/context/AuthContext.jsx` + `frontend/src/context/AppContext.jsx`

**Problem:**
`clearAppState` exists in AppContext but the `logout` function in AuthContext never calls it.
After logout, the previous user's moods, journals, and goals remain in memory. If another
user logs in on the same browser session, they briefly see the previous user's data.

**Fix:**
```js
// AuthContext.jsx — import and use clearAppState
const { clearAppState } = useApp();

const logout = async () => {
  try { await authAPI.logout(); } catch (_) {}
  finally {
    clearAppState(); // <-- add this
    localStorage.removeItem("moodly_token");
    setAuthToken(null);
    setUser(null);
    setToken(null);
  }
};
```
Note: AuthContext would need to be nested inside AppProvider, or clearAppState needs
to be called from a component that has access to both contexts.

---

### 17. HIGH — `style jsx` is not valid in React without styled-jsx library

**File:** Every page and many components (Dashboard.jsx, MoodTracker.jsx, Journal.jsx, etc.)

**Problem:**
```jsx
<style jsx>{` ... `}</style>
```
`jsx` is a styled-jsx prop that only works with Next.js or if you install the `styled-jsx`
package. In a plain Vite + React project, this silently does nothing — the styles are
injected as a plain `<style>` tag without scoping, which can cause global CSS leaks.

**Fix:** Either:
- Move all these styles to `index.css` or a dedicated CSS module, or
- Use Tailwind utility classes (which you're already using everywhere), or
- Install `styled-jsx` if you want to keep this pattern:
  ```
  npm install styled-jsx
  ```

---

### 18. MEDIUM — Google Fonts loaded via @import inside style tags (performance issue)

**File:** Dashboard.jsx, MoodTracker.jsx, Journal.jsx, and many components

**Problem:**
```js
<style jsx>{`
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display...');
`}</style>
```
Loading fonts via `@import` inside component style tags is the slowest way to load fonts.
It blocks rendering and the font is re-requested on every component mount.

**Fix:** Load fonts once in `index.html` using a `<link>` tag in the `<head>`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@300;400;500;600&family=Quicksand:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```
Then remove all the `@import` lines from every component.

---

### 19. MEDIUM — Inline `style={{ fontFamily: ... }}` repeated on every single element

**File:** Almost every component in the project

**Problem:**
```jsx
<p style={{ fontFamily: "'Quicksand', sans-serif" }}>...</p>
```
This pattern appears hundreds of times across the codebase. It's verbose, hard to maintain,
and slightly hurts performance (new object created on every render).

**Fix:** Set the font globally in `index.css` or `tailwind.config.js`:
```css
/* index.css */
body { font-family: 'Quicksand', sans-serif; }
h1, h2, h3 { font-family: 'Playfair Display', serif; }
```
Then remove all the inline `style={{ fontFamily }}` props.

---

### 20. MEDIUM — No loading state shown while AuthContext restores session

**File:** `frontend/src/context/AuthContext.jsx`

**Problem:**
```jsx
{!loading && children}
```
While the session is being restored (checking localStorage + calling `/api/auth/me`),
the entire app renders nothing — a blank white screen. This is jarring for users.

**Fix:** Show a loading spinner:
```jsx
if (loading) return (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-4 border-violet-500 border-t-transparent" />
  </div>
);
return <>{children}</>;
```

---

### 21. MEDIUM — MoodTracker fetches `limit: 500` moods on every mount

**File:** `frontend/src/pages/MoodTracker.jsx`

**Problem:**
```js
fetchMoods({ limit: 500 });
```
Fetching 500 records on every page visit is wasteful. The calendar only needs the current
month's data. This will get slower as users log more moods.

**Fix:** Fetch only the relevant date range:
```js
const now = new Date();
const from = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
fetchMoods({ limit: 100, from });
```

---

### 22. MEDIUM — Journal page fetches `limit: 100` entries on mount

**File:** `frontend/src/pages/Journal.jsx`

**Problem:**
```js
fetchJournals({ limit: 100 });
```
Same issue as above. Should use pagination instead of loading everything upfront.

**Fix:** Use the pagination system that's already built into the backend:
```js
fetchJournals({ limit: 10, page: 1 });
```
Then implement "load more" or page navigation in JournalEntries component.

---

### 23. LOW — No 404 / error boundary for failed API calls in components

**File:** Multiple components (EmotionTrends, WeeklyOverview, MoodInsights, etc.)

**Problem:**
If an API call fails, most components either show nothing or show stale data silently.
There's no user-facing error message in most dashboard widgets.

**Fix:** Use the `error` state already available from AppContext:
```jsx
const { moods, moodsError, moodsLoading } = useApp();

if (moodsError) return <div className="text-red-500 text-sm p-4">{moodsError}</div>;
if (moodsLoading) return <div>Loading...</div>;
```

---

### 24. LOW — `utils/` folder is completely empty

**File:** `frontend/src/utils/`

**Problem:**
The utils folder exists but has no files. Logic like date formatting, mood color mapping,
and percentage calculations is duplicated across multiple components instead of being
centralized here.

**Fix:** Create utility files:
- `utils/moodUtils.js` — mood colors, emoji maps, positive mood list
- `utils/dateUtils.js` — date formatting helpers
- `utils/formatters.js` — number/percentage formatters

---

## ARCHITECTURE / GENERAL ISSUES

---

### 25. No tests anywhere

**Problem:**
There are zero tests — no unit tests, no integration tests, no API tests.
The test script in both package.json files just prints an error.

**Fix (start small):**
- Backend: Add Jest + Supertest for controller tests
  ```
  npm install --save-dev jest supertest
  ```
- Frontend: Add Vitest (already compatible with Vite) for component tests
  ```
  npm install --save-dev vitest @testing-library/react
  ```

---

### 26. No environment variable validation on startup

**File:** `backend/server.js`

**Problem:**
If `MONGODB_URI` or `JWT_SECRET` are missing from `.env`, the app starts anyway and
crashes later with a confusing error. `generateToken.js` does check for JWT_SECRET,
but only when a token is generated (at login time), not at startup.

**Fix:** Add a startup check in server.js:
```js
const REQUIRED_ENV = ["MONGODB_URI", "JWT_SECRET"];
REQUIRED_ENV.forEach(key => {
  if (!process.env[key]) {
    console.error(`FATAL: Missing required environment variable: ${key}`);
    process.exit(1);
  }
});
```

---

### 27. `.env` files should not be in the repository

**File:** `backend/.env`, `frontend/.env`

**Problem:**
Both `.env` files exist in the project. If this repo is ever pushed to GitHub,
real credentials (MongoDB URI, JWT secret, Cloudinary keys) will be exposed.

**Fix:**
1. Add `.env` to `.gitignore` (check if it's already there)
2. Create `.env.example` files with placeholder values for documentation:
```
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/dbname
JWT_SECRET=<your-strong-secret>
CLOUDINARY_CLOUD_NAME=<your-cloud-name>
```

---

*End of analysis. Total issues found: 27*
*Priority order: Fix #1, #2, #3, #4, #5 first — these will cause runtime crashes.*
