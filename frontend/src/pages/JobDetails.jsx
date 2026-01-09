import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { MapPin, Briefcase, DollarSign, Calendar } from 'lucide-react';

const JobDetails = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();

    const [showApplyModal, setShowApplyModal] = useState(false);
    const [coverLetter, setCoverLetter] = useState('');
    const [resume, setResume] = useState(null);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const { data } = await api.get(`/jobs/${id}`);
                setJob(data);
            } catch (error) {
                toast.error('Failed to load job details');
            } finally {
                setLoading(false);
            }
        };
        fetchJob();
    }, [id]);

    const handleApply = async (e) => {
        e.preventDefault();
        if (!resume) {
            toast.error('Please upload a resume');
            return;
        }

        const formData = new FormData();
        formData.append('jobId', id);
        formData.append('coverLetter', coverLetter);
        formData.append('resume', resume);

        try {
            await api.post('/applications/apply', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });
            toast.success('Application submitted successfully!');
            setShowApplyModal(false);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to apply');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (!job) return <div>Job not found</div>;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
                    <p className="text-xl text-blue-600 font-medium">{job.company}</p>
                </div>
                {user && user.role === 'candidate' && (
                    <button
                        onClick={() => setShowApplyModal(true)}
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        Apply Now
                    </button>
                )}
            </div>

            <div className="flex flex-wrap gap-6 mb-8 text-gray-600 border-b pb-8">
                <div className="flex items-center"><MapPin className="mr-2" /> {job.location}</div>
                <div className="flex items-center"><Briefcase className="mr-2" /> {job.jobType}</div>
                <div className="flex items-center"><DollarSign className="mr-2" /> {job.salary.toLocaleString()}</div>
                <div className="flex items-center"><Calendar className="mr-2" /> Posted {new Date(job.createdAt).toLocaleDateString()}</div>
            </div>

            <div className="prose max-w-none">
                <h3 className="text-xl font-bold mb-4">Job Description</h3>
                <p className="whitespace-pre-wrap text-gray-700 leading-relaxed">{job.description}</p>
            </div>

            {showApplyModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl p-8 max-w-lg w-full">
                        <h2 className="text-2xl font-bold mb-4">Apply for {job.title}</h2>
                        <form onSubmit={handleApply}>
                            <div className="mb-4">
                                <label className="block text-gray-700 mb-2">Resume (PDF/DOC)</label>
                                <input
                                    type="file"
                                    accept=".pdf,.doc,.docx"
                                    onChange={(e) => setResume(e.target.files[0])}
                                    className="w-full border p-2 rounded"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 mb-2">Cover Letter</label>
                                <textarea
                                    value={coverLetter}
                                    onChange={(e) => setCoverLetter(e.target.value)}
                                    className="w-full border p-2 rounded h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    placeholder="Why are you a good fit?"
                                />
                            </div>
                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowApplyModal(false)}
                                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                                >
                                    Submit Application
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default JobDetails;
