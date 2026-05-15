// server/routes/postRoute.js
import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  createPost,
  getPosts,
  getMyPosts,
  getPostById,
  updatePost,
  deletePost,
  toggleLike,
} from "../controllers/postController.js";

const router = express.Router();

router.use(protect);

router.route("/")
  .get(getPosts)      // GET  /api/posts?page=1&limit=10  (public feed)
  .post(createPost);  // POST /api/posts

router.get("/me", getMyPosts); // GET /api/posts/me (my posts only)

router.route("/:id")
  .get(getPostById)   // GET    /api/posts/:id
  .put(updatePost)    // PUT    /api/posts/:id
  .delete(deletePost);// DELETE /api/posts/:id

router.patch("/:id/like", toggleLike); // PATCH /api/posts/:id/like

export default router;