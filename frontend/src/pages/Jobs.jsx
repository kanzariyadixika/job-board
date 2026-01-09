import { useState, useEffect } from 'react';
import api from '../api';
import JobCard from '../components/JobCard';
import { Search } from 'lucide-react';

const Jobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [keyword, setKeyword] = useState('');

    const fetchJobs = async (term = '') => {
        setLoading(true);
        try {
            const { data } = await api.get(`/jobs?keyword=${term}`);
            setJobs(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs(keyword);
    };

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-6">Latest Job Openings</h1>
                <form onSubmit={handleSearch} className="flex gap-2 max-w-2xl">
                    <div className="relative flex-grow">
                        <input
                            type="text"
                            placeholder="Search by title, company, or keywords..."
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <Search className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
                    </div>
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        Search
                    </button>
                </form>
            </div>

            {loading ? (
                <div className="text-center py-12">Loading jobs...</div>
            ) : (
                <div className="grid md:grid-cols-2 gap-6">
                    {jobs.length > 0 ? (
                        jobs.map((job) => <JobCard key={job._id} job={job} />)
                    ) : (
                        <p className="text-gray-500 text-lg">No jobs found matching your criteria.</p>
                    )}
                </div>
            )}
        </div>
    );
};

export default Jobs;
