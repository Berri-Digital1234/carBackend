import Job from '../models/Job.model.js';
import JobApplication from '../models/JobApplication.model.js';

// Get all active jobs
export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ isActive: true }).sort({ postedDate: -1 });
    res.status(200).json(jobs);
  } catch (error) {
    console.error('Error fetching jobs:', error);
    res.status(500).json({ message: 'Failed to fetch jobs' });
  }
};

// Get job by ID
export const getJobById = async (req, res) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id);
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    if (!job.isActive) {
      return res.status(404).json({ message: 'Job is no longer available' });
    }
    
    res.status(200).json(job);
  } catch (error) {
    console.error('Error fetching job:', error);
    res.status(500).json({ message: 'Failed to fetch job' });
  }
};

// Create a new job (admin only)
export const createJob = async (req, res) => {
  try {
    const {
      title,
      department,
      location,
      type,
      experience,
      description,
      responsibilities,
      requirements,
      benefits
    } = req.body;
    
    const newJob = new Job({
      title,
      department,
      location,
      type,
      experience,
      description,
      responsibilities,
      requirements,
      benefits
    });
    
    const savedJob = await newJob.save();
    res.status(201).json(savedJob);
  } catch (error) {
    console.error('Error creating job:', error);
    res.status(500).json({ message: 'Failed to create job' });
  }
};

// Update a job (admin only)
export const updateJob = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const updatedJob = await Job.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!updatedJob) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    res.status(200).json(updatedJob);
  } catch (error) {
    console.error('Error updating job:', error);
    res.status(500).json({ message: 'Failed to update job' });
  }
};

// Delete a job (admin only)
export const deleteJob = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedJob = await Job.findByIdAndDelete(id);
    
    if (!deletedJob) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    res.status(200).json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error('Error deleting job:', error);
    res.status(500).json({ message: 'Failed to delete job' });
  }
};

// Submit job application
export const submitApplication = async (req, res) => {
  try {
    const {
      jobId,
      firstName,
      lastName,
      email,
      phone,
      coverLetter,
      linkedin,
      portfolio,
      startDate,
      referral
    } = req.body;
    
    // Check if job exists and is active
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    if (!job.isActive) {
      return res.status(400).json({ message: 'This job is no longer accepting applications' });
    }
    
    // Handle file upload (resume)
    let resumeUrl = '';
    if (req.file) {
      // In a real implementation, this would be the URL to the uploaded file
      // For now, we'll store the filename
      resumeUrl = `/uploads/resumes/${req.file.filename}`;
    }
    
    // Create job application
    const newApplication = new JobApplication({
      jobId,
      firstName,
      lastName,
      email,
      phone,
      resume: resumeUrl,
      coverLetter,
      linkedin,
      portfolio,
      startDate,
      referral
    });
    
    const savedApplication = await newApplication.save();
    
    // Populate job details for response
    const populatedApplication = await JobApplication.findById(savedApplication._id)
      .populate('jobId', 'title department');
    
    res.status(201).json(populatedApplication);
  } catch (error) {
    console.error('Error submitting application:', error);
    res.status(500).json({ message: 'Failed to submit application' });
  }
};

// Get all applications for a job (admin only)
export const getApplicationsByJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    
    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    const applications = await JobApplication.find({ jobId })
      .sort({ submittedDate: -1 });
    
    res.status(200).json(applications);
  } catch (error) {
    console.error('Error fetching applications:', error);
    res.status(500).json({ message: 'Failed to fetch applications' });
  }
};

// Get application by ID (admin only)
export const getApplicationById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const application = await JobApplication.findById(id)
      .populate('jobId', 'title department');
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    
    res.status(200).json(application);
  } catch (error) {
    console.error('Error fetching application:', error);
    res.status(500).json({ message: 'Failed to fetch application' });
  }
};

// Update application status (admin only)
export const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const updatedApplication = await JobApplication.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    ).populate('jobId', 'title department');
    
    if (!updatedApplication) {
      return res.status(404).json({ message: 'Application not found' });
    }
    
    res.status(200).json(updatedApplication);
  } catch (error) {
    console.error('Error updating application status:', error);
    res.status(500).json({ message: 'Failed to update application status' });
  }
};