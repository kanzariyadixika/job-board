import Job from '../models/Job.js';

// @desc    Get all jobs
// @route   GET /api/jobs
// @access  Public
const getJobs = async (req, res) => {
    const keyword = req.query.keyword
        ? {
            title: {
                $regex: req.query.keyword,
                $options: 'i',
            },
        }
        : {};

    const jobs = await Job.find({ ...keyword }).populate('postedBy', 'name company');
    res.json(jobs);
};

// @desc    Get job by ID
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = async (req, res) => {
    const job = await Job.findById(req.params.id).populate('postedBy', 'name company');

    if (job) {
        res.json(job);
    } else {
        res.status(404).json({ message: 'Job not found' });
    }
};

// @desc    Create a job
// @route   POST /api/jobs
// @access  Private/Employer
const createJob = async (req, res) => {
    const { title, description, company, location, jobType, salary } = req.body;

    const job = new Job({
        title,
        description,
        company,
        location,
        jobType,
        salary,
        postedBy: req.user._id,
    });

    const createdJob = await job.save();
    res.status(201).json(createdJob);
};

// @desc    Update a job
// @route   PUT /api/jobs/:id
// @access  Private/Employer
const updateJob = async (req, res) => {
    const job = await Job.findById(req.params.id);

    if (job) {
        if (job.postedBy.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to update this job' });
        }

        job.title = req.body.title || job.title;
        job.description = req.body.description || job.description;
        job.company = req.body.company || job.company;
        job.location = req.body.location || job.location;
        job.jobType = req.body.jobType || job.jobType;
        job.salary = req.body.salary || job.salary;

        const updatedJob = await job.save();
        res.json(updatedJob);
    } else {
        res.status(404).json({ message: 'Job not found' });
    }
};

// @desc    Delete a job
// @route   DELETE /api/jobs/:id
// @access  Private/Employer
const deleteJob = async (req, res) => {
    const job = await Job.findById(req.params.id);

    if (job) {
        if (job.postedBy.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized to delete this job' });
        }

        await job.deleteOne();
        res.json({ message: 'Job removed' });
    } else {
        res.status(404).json({ message: 'Job not found' });
    }
};

// @desc    Get my jobs
// @route   GET /api/jobs/my-jobs
// @access  Private/Employer
const getMyJobs = async (req, res) => {
    const jobs = await Job.find({ postedBy: req.user._id }).sort({ createdAt: -1 });
    res.json(jobs);
};

export { getJobs, getJobById, createJob, updateJob, deleteJob, getMyJobs };

