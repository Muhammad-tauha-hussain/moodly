import { createContext, useState, useContext, useCallback } from "react";
import { moodAPI, journalAPI, goalAPI, reminderAPI, postAPI } from "../services/api.js";

export const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside <AppProvider>");
  return context;
};

const initialState = {
  data: [],
  loading: false,
  error: null,
  pagination: null,
};

export const AppProvider = ({ children }) => {
  const [moods, setMoods]         = useState(initialState);
  const [moodStats, setMoodStats] = useState(null);
  const [journals, setJournals]   = useState(initialState);
  const [goals, setGoals]         = useState(initialState);
  const [reminders, setReminders] = useState(initialState);
  const [posts, setPosts]         = useState(initialState);

  // ✅ Fix — withLoading now guarantees loading:false on both success AND failure
  const withLoading = async (setter, apiCall) => {
    setter((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const result = await apiCall();
      // ✅ loading is reset here on success so individual fetchers don't need to
      setter((prev) => ({ ...prev, loading: false }));
      return result;
    } catch (error) {
      const message = error.response?.data?.message || "Something went wrong.";
      setter((prev) => ({ ...prev, loading: false, error: message }));
      throw error;
    }
  };

  // ════════════════════════════════════════════════════════════════════════
  //  MOOD ACTIONS
  // ════════════════════════════════════════════════════════════════════════
  const fetchMoods = useCallback(async (params = {}) => {
    await withLoading(setMoods, async () => {
      const res = await moodAPI.getAll(params);
      setMoods({
        data: res.data.moods,
        loading: false,
        error: null,
        pagination: res.data.pagination,
      });
    });
  }, []);

  const fetchMoodStats = useCallback(async () => {
    try {
      const res = await moodAPI.getStats();
      setMoodStats(res.data);
    } catch (error) {
      console.error("[MOOD STATS ERROR]", error.message);
    }
  }, []);

  // ✅ Fix — all mutation functions now have try/catch with consistent error handling
  const addMood = async (moodData) => {
    try {
      const res = await moodAPI.create(moodData);
      const newMood = res.data.moodLog;
      setMoods((prev) => ({ ...prev, data: [newMood, ...prev.data] }));
      return { success: true, data: newMood };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to log mood.";
      return { success: false, error: message };
    }
  };

  const updateMood = async (id, moodData) => {
    try {
      const res = await moodAPI.update(id, moodData);
      const updated = res.data.moodLog;
      setMoods((prev) => ({
        ...prev,
        data: prev.data.map((m) => (m._id === id ? updated : m)),
      }));
      return { success: true, data: updated };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update mood.";
      return { success: false, error: message };
    }
  };

  const deleteMood = async (id) => {
    try {
      await moodAPI.delete(id);
      setMoods((prev) => ({
        ...prev,
        data: prev.data.filter((m) => m._id !== id),
      }));
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to delete mood.";
      return { success: false, error: message };
    }
  };

  // ════════════════════════════════════════════════════════════════════════
  //  JOURNAL ACTIONS
  // ════════════════════════════════════════════════════════════════════════
  const fetchJournals = useCallback(async (params = {}) => {
    await withLoading(setJournals, async () => {
      const res = await journalAPI.getAll(params);
      setJournals({
        data: res.data.journals,
        loading: false,
        error: null,
        pagination: res.data.pagination,
      });
    });
  }, []);

  const addJournal = async (journalData) => {
    try {
      const res = await journalAPI.create(journalData);
      const newJournal = res.data.journal;
      setJournals((prev) => ({ ...prev, data: [newJournal, ...prev.data] }));
      return { success: true, data: newJournal };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to create journal.";
      return { success: false, error: message };
    }
  };

  const updateJournal = async (id, journalData) => {
    try {
      const res = await journalAPI.update(id, journalData);
      const updated = res.data.journal;
      setJournals((prev) => ({
        ...prev,
        data: prev.data.map((j) => (j._id === id ? updated : j)),
      }));
      return { success: true, data: updated };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update journal.";
      return { success: false, error: message };
    }
  };

  const deleteJournal = async (id) => {
    try {
      await journalAPI.delete(id);
      setJournals((prev) => ({
        ...prev,
        data: prev.data.filter((j) => j._id !== id),
      }));
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to delete journal.";
      return { success: false, error: message };
    }
  };

  // ════════════════════════════════════════════════════════════════════════
  //  GOAL ACTIONS
  // ════════════════════════════════════════════════════════════════════════
  const fetchGoals = useCallback(async (params = {}) => {
    await withLoading(setGoals, async () => {
      const res = await goalAPI.getAll(params);
      setGoals({
        data: res.data.goals,
        loading: false,
        error: null,
        pagination: null,
      });
    });
  }, []);

  const addGoal = async (goalData) => {
    try {
      const res = await goalAPI.create(goalData);
      const newGoal = res.data.goal;
      setGoals((prev) => ({ ...prev, data: [newGoal, ...prev.data] }));
      return { success: true, data: newGoal };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to create goal.";
      return { success: false, error: message };
    }
  };

  const updateGoal = async (id, goalData) => {
    try {
      const res = await goalAPI.update(id, goalData);
      const updated = res.data.goal;
      setGoals((prev) => ({
        ...prev,
        data: prev.data.map((g) => (g._id === id ? updated : g)),
      }));
      return { success: true, data: updated };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update goal.";
      return { success: false, error: message };
    }
  };

  const updateGoalProgress = async (id, progress) => {
    try {
      const res = await goalAPI.updateProgress(id, progress);
      const updated = res.data.goal;
      setGoals((prev) => ({
        ...prev,
        data: prev.data.map((g) => (g._id === id ? updated : g)),
      }));
      return { success: true, data: updated };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update progress.";
      return { success: false, error: message };
    }
  };

  const deleteGoal = async (id) => {
    try {
      await goalAPI.delete(id);
      setGoals((prev) => ({
        ...prev,
        data: prev.data.filter((g) => g._id !== id),
      }));
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to delete goal.";
      return { success: false, error: message };
    }
  };

  // ════════════════════════════════════════════════════════════════════════
  //  REMINDER ACTIONS
  // ════════════════════════════════════════════════════════════════════════
  const fetchReminders = useCallback(async (params = {}) => {
    await withLoading(setReminders, async () => {
      const res = await reminderAPI.getAll(params);
      setReminders({
        data: res.data.reminders,
        loading: false,
        error: null,
        pagination: null,
      });
    });
  }, []);

  const addReminder = async (reminderData) => {
    try {
      const res = await reminderAPI.create(reminderData);
      const newReminder = res.data.reminder;
      setReminders((prev) => ({ ...prev, data: [newReminder, ...prev.data] }));
      return { success: true, data: newReminder };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to create reminder.";
      return { success: false, error: message };
    }
  };

  const updateReminder = async (id, reminderData) => {
    try {
      const res = await reminderAPI.update(id, reminderData);
      const updated = res.data.reminder;
      setReminders((prev) => ({
        ...prev,
        data: prev.data.map((r) => (r._id === id ? updated : r)),
      }));
      return { success: true, data: updated };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update reminder.";
      return { success: false, error: message };
    }
  };

  const toggleReminder = async (id) => {
    try {
      const res = await reminderAPI.toggle(id);
      const updated = res.data.reminder;
      setReminders((prev) => ({
        ...prev,
        data: prev.data.map((r) => (r._id === id ? updated : r)),
      }));
      return { success: true, data: updated };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to toggle reminder.";
      return { success: false, error: message };
    }
  };

  const deleteReminder = async (id) => {
    try {
      await reminderAPI.delete(id);
      setReminders((prev) => ({
        ...prev,
        data: prev.data.filter((r) => r._id !== id),
      }));
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Failed to delete reminder.";
      return { success: false, error: message };
    }
  };

  // ════════════════════════════════════════════════════════════════════════
  //  POST ACTIONS  ✅ Fix — was dead state with no actions
  // ════════════════════════════════════════════════════════════════════════
  const fetchPosts = useCallback(async (params = {}) => {
    await withLoading(setPosts, async () => {
      const res = await postAPI.getAll(params);
      setPosts({
        data: res.data.posts,
        loading: false,
        error: null,
        pagination: res.data.pagination,
      });
    });
  }, []);

  // ─── Clear all state on logout ───────────────────────────────────────────
  const clearAppState = useCallback(() => {
    setMoods(initialState);
    setJournals(initialState);
    setGoals(initialState);
    setReminders(initialState);
    setPosts(initialState);
    setMoodStats(null);
  }, []);

  return (
    <AppContext.Provider
      value={{
        // ── Mood ──────────────────────────────
        moods: moods.data,
        moodsLoading: moods.loading,
        moodsError: moods.error,
        moodsPagination: moods.pagination,
        moodStats,
        fetchMoods,
        fetchMoodStats,
        addMood,
        updateMood,
        deleteMood,

        // ── Journal ───────────────────────────
        journals: journals.data,
        journalsLoading: journals.loading,
        journalsError: journals.error,
        journalsPagination: journals.pagination,
        fetchJournals,
        addJournal,
        updateJournal,
        deleteJournal,

        // ── Goals ─────────────────────────────
        goals: goals.data,
        goalsLoading: goals.loading,
        goalsError: goals.error,
        fetchGoals,
        addGoal,
        updateGoal,
        updateGoalProgress,
        deleteGoal,

        // ── Reminders ─────────────────────────
        reminders: reminders.data,
        remindersLoading: reminders.loading,
        remindersError: reminders.error,
        fetchReminders,
        addReminder,
        updateReminder,
        toggleReminder,
        deleteReminder,

        // ── Posts ─────────────────────────────
        posts: posts.data,          // ✅ Fix — now exposed in context value
        postsLoading: posts.loading,
        postsError: posts.error,
        postsPagination: posts.pagination,
        fetchPosts,

        // ── Utility ───────────────────────────
        clearAppState,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};