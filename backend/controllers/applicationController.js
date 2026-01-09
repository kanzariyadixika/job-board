import Application from '../models/Application.js';
import Job from '../models/Job.js';

// @desc    Apply to a job
// @route   POST /api/applications/apply
// @access  Private/Candidate
const applyJob = async (req, res) => {
    const { jobId, coverLetter } = req.body;

    if (!req.file) {
        return res.status(400).json({ message: 'Please upload a resume' });
    }

    const job = await Job.findById(jobId);
    if (!job) {
        return res.status(404).json({ message: 'Job not found' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
        job: jobId,
        applicant: req.user._id,
    });

    if (existingApplication) {
        return res.status(400).json({ message: 'You have already applied to this job' });
    }

    const application = await Application.create({
        job: jobId,
        applicant: req.user._id,
        resume: req.file.path,
        coverLetter,
    });

    res.status(201).json(application);
};

// @desc    Get my applications
// @route   GET /api/applications/my-applications
// @access  Private/Candidate
const getMyApplications = async (req, res) => {
    const applications = await Application.find({ applicant: req.user._id })
        .populate('job', 'title company location')
        .sort({ createdAt: -1 });

    res.json(applications);
};

// @desc    Get applicants for a job
// @route   GET /api/applications/job/:jobId
// @access  Private/Employer
const getJobApplicants = async (req, res) => {
    const job = await Job.findById(req.params.jobId);

    if (!job) {
        return res.status(404).json({ message: 'Job not found' });
    }

    if (job.postedBy.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    const applications = await Application.find({ job: req.params.jobId })
        .populate('applicant', 'name email')
        .sort({ createdAt: -1 });

    res.json(applications);
};

// @desc    Update application status
// @route   PUT /api/applications/:id/status
// @access  Private/Employer
const updateApplicationStatus = async (req, res) => {
    const { status } = req.body;
    const application = await Application.findById(req.params.id).populate('job');

    if (!application) {
        return res.status(404).json({ message: 'Application not found' });
    }

    if (application.job.postedBy.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
    }

    application.status = status;
    await application.save();

    res.json(application);
};

export { applyJob, getMyApplications, getJobApplicants, updateApplicationStatus };
