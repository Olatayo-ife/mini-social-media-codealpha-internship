const express = require('express');
const router = express.Router();
const auth = require('../utils/authMiddleware');
const multer = require('multer');
const upload = multer({ dest: 'public/uploads/' });
const { createPost, editPost, deletePost, likePost, unlikePost, commentPost, feed, getPost, myPosts } = require('../controllers/posts');

router.post('/', auth, upload.single('image'), createPost);
router.put('/:id', auth, upload.single('image'), editPost);
router.delete('/:id', auth, deletePost);
router.post('/:id/like', auth, likePost);
router.post('/:id/unlike', auth, unlikePost);
router.post('/:id/comment', auth, commentPost);
router.get('/feed', auth, feed);
router.get('/:id', getPost);
router.get('/user/:username', myPosts);

module.exports = router;
