const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJobById,
  createJob,
  deleteJob
} = require('../controllers/jobController');
const {authenticateToken} = require('../middlewares/auth');

router.get('/:id', getJobById);
router.get('/', getJobs);
router.post('/', createJob);
router.delete('/:id', authenticateToken, deleteJob);

module.exports = router;