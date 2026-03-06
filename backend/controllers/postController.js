
import Post from "../models/Post.js";

export const createPost = async (req, res) => {
  try {
    const { content, anonymous } = req.body;

  const post = await Post.create({
    userId: req.user._id,
    content,
    anonymous,
  });

  res.status(201).json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
    
  }
  
};

export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
  } catch (error) {
    
    res.status(500).json({ message: error.message });
  }
  
};
