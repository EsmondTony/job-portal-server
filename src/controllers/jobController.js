const mongoose = require('mongoose');
const Job = require('../models/Job');

// Helper: Validate MongoDB ObjectId
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// Helper: Validate input body for creating/updating a job
const validateJobInput = ({ title, description, salary, type }) => {
  const errors = [];
  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    errors.push('Title is required and should be at least 3 characters.');
  }
  if (!description || typeof description !== 'string' || description.trim().length < 10) {
    errors.push('Description is required and should be at least 10 characters.');
  }
  if (salary === undefined || typeof salary !== 'number' || salary <= 0) {
    errors.push('Salary is required and should be a positive number.');
  }
  if (!type || !['Full-time', 'Part-time'].includes(type)) {
    errors.push('Type must be either Full-time or Part-time.');
  }
  return errors;
};

// GET /api/jobs
exports.getJobs = async (req, res) => {
  try {
    const { type } = req.query;
    const filter = {};

    if (type) {
      if (!['Full-time', 'Part-time'].includes(type)) {
        return res.status(400).json({
          success: false,
          message: "Invalid type. Must be either 'Full-time' or 'Part-time'."
        });
      }
      filter.type = type;
    }

    const jobs = await Job.find(filter);
    res.status(200).json({
      success: true,
      message: 'Jobs fetched successfully',
      data: { jobs }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch jobs',
      error: err.message
    });
  }
};

// GET /api/jobs/:id
exports.getJobById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job ID format'
      });
    }

    const job = await Job.findById(id);
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Job fetched successfully',
      data: { job }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch job',
      error: err.message
    });
  }
};

// POST /api/jobs
exports.createJob = async (req, res) => {
  try {
    const errors = validateJobInput(req.body);
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    const { title, description, salary, type } = req.body;
    const job = new Job({ title, description, salary, type });
    await job.save();

    res.status(201).json({
      success: true,
      message: 'Job created successfully',
      data: { job }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create job',
      error: error.message
    });
  }
};

// DELETE /api/jobs/:id
exports.deleteJob = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid job ID format'
      });
    }

    const deletedJob = await Job.findByIdAndDelete(id);
    if (!deletedJob) {
      return res.status(404).json({
        success: false,
        message: 'Job not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Job deleted successfully',
      data: { deletedJob }
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete job',
      error: err.message
    });
  }
};