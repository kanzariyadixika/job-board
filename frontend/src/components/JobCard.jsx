import { Link } from 'react-router-dom';
import { MapPin, Briefcase, DollarSign, Clock } from 'lucide-react';

const JobCard = ({ job }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition">
            <h3 className="text-xl font-bold text-gray-800 mb-2">{job.title}</h3>
            <p className="text-gray-600 font-medium mb-4">{job.company}</p>

            <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {job.location}
                </div>
                <div className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    {job.jobType}
                </div>
                <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-1" />
                    {job.salary.toLocaleString()}
                </div>
                <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {new Date(job.createdAt).toLocaleDateString()}
                </div>
            </div>

            <Link
                to={`/jobs/${job._id}`}
                className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-md font-medium hover:bg-blue-200 transition"
            >
                View Details
            </Link>
        </div>
    );
};

export default JobCard;
