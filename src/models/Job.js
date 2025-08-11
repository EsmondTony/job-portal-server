const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    minlength: [3, 'Job title must be at least 3 characters long']
  },
  description: {
    type: String,
    required: [true, 'Job description is required'],
    minlength: [10, 'Job description must be at least 10 characters long']
  },
  salary: {
    type: Number,
    required: [true, 'Salary is required'],
    min: [1, 'Salary must be greater than 0']
  },
  type: {
    type: String,
    enum: {
      values: ['Full-time', 'Part-time'],
      message: 'Job type must be either Full-time or Part-time'
    },
    required: [true, 'Job type is required'],
    index: true
  },
  postedDate: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Job', jobSchema);