import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import { toast } from 'react-toastify';
import { Trash2, Edit, Eye, Plus } from 'lucide-react';

const Dashboard = () => {
    const { user } = useAuth();
    const [data, setData] = useState([]); // Jobs for employer, Applications for candidate
    const [loading, setLoading] = useState(true);

    // Employer: State for Create/Edit Job Modal
    const [showJobModal, setShowJobModal] = useState(false);
    const [jobForm, setJobForm] = useState({
        title: '', description: '', company: '', location: '', jobType: 'Full-time', salary: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const [currentJobId, setCurrentJobId] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (user.role === 'employer') {
                    // Add endpoint for my-jobs or filter manually (if temp)
                    // Ideally use /api/jobs/my-jobs
                    const res = await api.get('/jobs/my-jobs');
                    setData(res.data);
                } else {
                    const res = await api.get('/applications/my-applications');
                    setData(res.data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [user.role]);

    const handleDeleteJob = async (id) => {
        if (confirm('Are you sure you want to delete this job?')) {
            try {
                await api.delete(`/jobs/${id}`);
                setData(data.filter(job => job._id !== id));
                toast.success('Job deleted');
            } catch (error) {
                toast.error('Failed to delete');
            }
        }
    };

    const handleCreateOrUpdateJob = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                const { data: updated } = await api.put(`/jobs/${currentJobId}`, jobForm);
                setData(data.map(d => d._id === currentJobId ? updated : d));
                toast.success('Job updated');
            } else {
                const { data: created } = await api.post('/jobs', jobForm);
                setData([...data, created]);
                toast.success('Job posted');
            }
            setShowJobModal(false);
            // Reset form
            setJobForm({ title: '', description: '', company: '', location: '', jobType: 'Full-time', salary: '' });
            setIsEditing(false);
        } catch (error) {
            toast.error('Failed to save job');
        }
    };

    const openEditModal = (job) => {
        setJobForm({ ...job });
        setCurrentJobId(job._id);
        setIsEditing(true);
        setShowJobModal(true);
    };

    if (loading) return <div>Loading dashboard...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">
                    {user.role === 'employer' ? 'Employer Dashboard' : 'Candidate Dashboard'}
                </h1>
                {user.role === 'employer' && (
                    <button
                        onClick={() => {
                            setJobForm({ title: '', description: '', company: '', location: '', jobType: 'Full-time', salary: '' });
                            setIsEditing(false);
                            setShowJobModal(true);
                        }}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700"
                    >
                        <Plus className="mr-2 w-4 h-4" /> Post New Job
                    </button>
                )}
            </div>

            <div className="bg-white rounded-lg shadow overflow-hidden">
                {user.role === 'employer' ? (
                    <div>
                        <div className="grid grid-cols-12 gap-4 p-4 border-b font-semibold bg-gray-50">
                            <div className="col-span-4">Job Title</div>
                            <div className="col-span-3">Location</div>
                            <div className="col-span-2">Type</div>
                            <div className="col-span-3 text-right">Actions</div>
                        </div>
                        {data.length === 0 ? <div className="p-4 text-center text-gray-500">No jobs posted yet.</div> : (
                            data.map(job => (
                                <div key={job._id} className="grid grid-cols-12 gap-4 p-4 border-b hover:bg-gray-50 items-center">
                                    <div className="col-span-4 font-medium">{job.title}</div>
                                    <div className="col-span-3 text-gray-600">{job.location}</div>
                                    <div className="col-span-2 text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded w-fit">{job.jobType}</div>
                                    <div className="col-span-3 flex justify-end gap-2">
                                        <button onClick={() => openEditModal(job)} className="p-1 text-blue-600 hover:bg-blue-50 rounded"><Edit className="w-4 h-4" /></button>
                                        <button onClick={() => handleDeleteJob(job._id)} className="p-1 text-red-600 hover:bg-red-50 rounded"><Trash2 className="w-4 h-4" /></button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                ) : (
                    <div>
                        <div className="grid grid-cols-12 gap-4 p-4 border-b font-semibold bg-gray-50">
                            <div className="col-span-4">Job</div>
                            <div className="col-span-3">Company</div>
                            <div className="col-span-2">Date Applied</div>
                            <div className="col-span-3">Status</div>
                        </div>
                        {data.length === 0 ? <div className="p-4 text-center text-gray-500">No applications yet.</div> : (
                            data.map(app => (
                                <div key={app._id} className="grid grid-cols-12 gap-4 p-4 border-b hover:bg-gray-50 items-center">
                                    <div className="col-span-4 font-medium">{app.job?.title || 'Unknown Job'}</div>
                                    <div className="col-span-3 text-gray-600">{app.job?.company || 'Unknown'}</div>
                                    <div className="col-span-2">{new Date(app.createdAt).toLocaleDateString()}</div>
                                    <div className="col-span-3">
                                        <span className={`px-2 py-1 rounded text-sm ${app.status === 'Accepted' ? 'bg-green-100 text-green-800' :
                                                app.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                                                    'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {app.status}
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>

            {/* Job Modal */}
            {showJobModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-4">{isEditing ? 'Edit Job' : 'Post a Job'}</h2>
                        <form onSubmit={handleCreateOrUpdateJob} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="md:col-span-2">
                                <label className="block text-gray-700 mb-1">Job Title</label>
                                <input type="text" className="w-full border p-2 rounded" value={jobForm.title} onChange={e => setJobForm({ ...jobForm, title: e.target.value })} required />
                            </div>
                            <div>
                                <label className="block text-gray-700 mb-1">Company</label>
                                <input type="text" className="w-full border p-2 rounded" value={jobForm.company} onChange={e => setJobForm({ ...jobForm, company: e.target.value })} required />
                            </div>
                            <div>
                                <label className="block text-gray-700 mb-1">Location</label>
                                <input type="text" className="w-full border p-2 rounded" value={jobForm.location} onChange={e => setJobForm({ ...jobForm, location: e.target.value })} required />
                            </div>
                            <div>
                                <label className="block text-gray-700 mb-1">Salary</label>
                                <input type="number" className="w-full border p-2 rounded" value={jobForm.salary} onChange={e => setJobForm({ ...jobForm, salary: e.target.value })} required />
                            </div>
                            <div>
                                <label className="block text-gray-700 mb-1">Type</label>
                                <select className="w-full border p-2 rounded" value={jobForm.jobType} onChange={e => setJobForm({ ...jobForm, jobType: e.target.value })}>
                                    <option>Full-time</option>
                                    <option>Part-time</option>
                                    <option>Contract</option>
                                </select>
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-gray-700 mb-1">Description</label>
                                <textarea className="w-full border p-2 rounded h-32" value={jobForm.description} onChange={e => setJobForm({ ...jobForm, description: e.target.value })} required />
                            </div>

                            <div className="md:col-span-2 flex justify-end gap-3 mt-4">
                                <button type="button" onClick={() => setShowJobModal(false)} className="px-4 py-2 border rounded hover:bg-gray-100">Cancel</button>
                                <button type="submit" className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Job</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
