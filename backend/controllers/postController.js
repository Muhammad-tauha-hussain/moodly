// server/controllers/postController.js
import Post from "../models/Post.js";

/* ─── CREATE POST ─────────────────────────────────────────────────────────── */
export const createPost = async (req, res) => {
  try {
    const { content, anonymous } = req.body;

    // Validation
    if (!content || content.trim().length === 0) {
      return res.status(400).json({ message: "Post content is required." });
    }

    if (content.trim().length < 5) {
      return res.status(400).json({ message: "Post must be at least 5 characters." });
    }

    if (content.trim().length > 10000) {
      return res.status(400).json({ message: "Post cannot exceed 10000 characters." });
    }

    const post = await Post.create({
      userId: req.user._id,
      content: content.trim(),
      anonymous: Boolean(anonymous) || false,
      likes: [],
    });

    // Populate user info — but hide it if anonymous
    const populatedPost = await Post.findById(post._id).populate(
      "userId",
      "name avatar"
    );

    res.status(201).json({
      message: "Post created successfully.",
      post: formatPost(populatedPost, req.user._id),
    });
  } catch (error) {
    console.error("[CREATE POST ERROR]", error.message);
    res.status(500).json({ message: "Failed to create post." });
  }
};

/* ─── GET ALL POSTS (paginated, public feed) ─────────────────────────────── */
export const getPosts = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 10);
    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      Post.find()
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("userId", "name avatar"),
      Post.countDocuments(),
    ]);

    res.json({
      posts: posts.map((post) => formatPost(post, req.user._id)),
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasMore: page * limit < total,
      },
    });
  } catch (error) {
    console.error("[GET POSTS ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch posts." });
  }
};

/* ─── GET MY POSTS ────────────────────────────────────────────────────────── */
export const getMyPosts = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, parseInt(req.query.limit) || 10);
    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      Post.find({ userId: req.user._id })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Post.countDocuments({ userId: req.user._id }),
    ]);

    res.json({
      posts,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        hasMore: page * limit < total,
      },
    });
  } catch (error) {
    console.error("[GET MY POSTS ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch your posts." });
  }
};

/* ─── GET SINGLE POST ─────────────────────────────────────────────────────── */
export const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("userId", "name avatar");

    if (!post) {
      return res.status(404).json({ message: "Post not found." });
    }

    res.json(formatPost(post, req.user._id));
  } catch (error) {
    console.error("[GET POST ERROR]", error.message);
    res.status(500).json({ message: "Failed to fetch post." });
  }
};

/* ─── UPDATE POST ─────────────────────────────────────────────────────────── */
export const updatePost = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content || content.trim().length === 0) {
      return res.status(400).json({ message: "Content cannot be empty." });
    }

    if (content.trim().length > 1000) {
      return res.status(400).json({ message: "Post cannot exceed 1000 characters." });
    }

    // Only owner can update — userId check in query
    const updatedPost = await Post.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { content: content.trim() },
      { new: true }
    ).populate("userId", "name avatar");

    if (!updatedPost) {
      return res.status(404).json({ message: "Post not found or you are not the owner." });
    }

    res.json({
      message: "Post updated successfully.",
      post: formatPost(updatedPost, req.user._id),
    });
  } catch (error) {
    console.error("[UPDATE POST ERROR]", error.message);
    res.status(500).json({ message: "Failed to update post." });
  }
};

/* ─── DELETE POST ─────────────────────────────────────────────────────────── */
export const deletePost = async (req, res) => {
  try {
    const deleted = await Post.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id, // ownership check
    });

    if (!deleted) {
      return res.status(404).json({ message: "Post not found or you are not the owner." });
    }

    res.json({ message: "Post deleted successfully." });
  } catch (error) {
    console.error("[DELETE POST ERROR]", error.message);
    res.status(500).json({ message: "Failed to delete post." });
  }
};

/* ─── TOGGLE LIKE ─────────────────────────────────────────────────────────── */
export const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found." });
    }

    const userId = req.user._id.toString();
    const alreadyLiked = post.likes.map(String).includes(userId);

    if (alreadyLiked) {
      // Unlike
      post.likes = post.likes.filter((id) => id.toString() !== userId);
    } else {
      // Like
      post.likes.push(req.user._id);
    }

    await post.save();

    res.json({
      message: alreadyLiked ? "Post unliked." : "Post liked.",
      likesCount: post.likes.length,
      liked: !alreadyLiked,
    });
  } catch (error) {
    console.error("[TOGGLE LIKE ERROR]", error.message);
    res.status(500).json({ message: "Failed to toggle like." });
  }
};

/* ─── HELPER: format post (hide user info if anonymous) ──────────────────── */
const formatPost = (post, currentUserId) => {
  const obj = post.toObject ? post.toObject() : post;

  // If anonymous, hide the author's identity from other users
  if (obj.anonymous && obj.userId?._id?.toString() !== currentUserId?.toString()) {
    obj.userId = { name: "Anonymous", avatar: null };
  }

  obj.isLiked = obj.likes?.map(String).includes(currentUserId?.toString()) || false;
  obj.likesCount = obj.likes?.length || 0;

  return obj;
};