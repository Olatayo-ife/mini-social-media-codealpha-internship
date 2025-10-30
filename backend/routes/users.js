const express = require('express');
const router = express.Router();
const auth = require('../utils/authMiddleware');
const multer = require('multer');
const upload = multer({ dest: 'public/uploads/' });
const { getProfile, updateProfile, followUser, unfollowUser, searchUsers } = require('../controllers/users');

router.get('/:username', getProfile);
router.post('/me', auth, upload.single('avatar'), updateProfile);
router.post('/:id/follow', auth, followUser);
router.post('/:id/unfollow', auth, unfollowUser);
router.get('/', searchUsers);

module.exports = router;
