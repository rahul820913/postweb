const express = require('express');
const router = express.Router();

// Mock data for demonstration
let posts = [
  {
    id: '1',
    title: 'Welcome to our Full Stack App',
    content: 'This is a sample post to demonstrate the full stack functionality.',
    author: 'Admin',
    createdAt: new Date().toISOString(),
    likes: 5
  },
  {
    id: '2',
    title: 'Getting Started with React',
    content: 'React is a powerful library for building user interfaces.',
    author: 'Admin',
    createdAt: new Date().toISOString(),
    likes: 3
  }
];

// Get all posts
router.get('/posts', (req, res) => {
  try {
    res.json({ posts });
  } catch (error) {
    console.error('Get posts error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single post
router.get('/posts/:id', (req, res) => {
  try {
    const post = posts.find(p => p.id === req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json({ post });
  } catch (error) {
    console.error('Get post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new post
router.post('/posts', (req, res) => {
  try {
    const { title, content, author } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'Title and content are required' });
    }

    const newPost = {
      id: Date.now().toString(),
      title,
      content,
      author: author || 'Anonymous',
      createdAt: new Date().toISOString(),
      likes: 0
    };

    posts.push(newPost);

    res.status(201).json({
      message: 'Post created successfully',
      post: newPost
    });
  } catch (error) {
    console.error('Create post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update post
router.put('/posts/:id', (req, res) => {
  try {
    const { title, content } = req.body;
    const postIndex = posts.findIndex(p => p.id === req.params.id);
    
    if (postIndex === -1) {
      return res.status(404).json({ message: 'Post not found' });
    }

    if (title) posts[postIndex].title = title;
    if (content) posts[postIndex].content = content;

    res.json({
      message: 'Post updated successfully',
      post: posts[postIndex]
    });
  } catch (error) {
    console.error('Update post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete post
router.delete('/posts/:id', (req, res) => {
  try {
    const postIndex = posts.findIndex(p => p.id === req.params.id);
    
    if (postIndex === -1) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const deletedPost = posts.splice(postIndex, 1)[0];

    res.json({
      message: 'Post deleted successfully',
      post: deletedPost
    });
  } catch (error) {
    console.error('Delete post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Like a post
router.post('/posts/:id/like', (req, res) => {
  try {
    const postIndex = posts.findIndex(p => p.id === req.params.id);
    
    if (postIndex === -1) {
      return res.status(404).json({ message: 'Post not found' });
    }

    posts[postIndex].likes += 1;

    res.json({
      message: 'Post liked successfully',
      post: posts[postIndex]
    });
  } catch (error) {
    console.error('Like post error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get statistics
router.get('/stats', (req, res) => {
  try {
    const stats = {
      totalPosts: posts.length,
      totalLikes: posts.reduce((sum, post) => sum + post.likes, 0),
      averageLikes: posts.length > 0 ? (posts.reduce((sum, post) => sum + post.likes, 0) / posts.length).toFixed(2) : 0
    };

    res.json({ stats });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 