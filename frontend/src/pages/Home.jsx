import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
            <h1 className="text-5xl font-extrabold text-blue-900 mb-6">
                Find Your Dream Job Today
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
                Connect with top employers and discover opportunities that match your skills and aspirations.
            </p>

            <div className="flex space-x-4">
                <Link
                    to="/jobs"
                    className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition flex items-center"
                >
                    <Search className="mr-2" />
                    Browse Jobs
                </Link>
                <Link
                    to="/register"
                    className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-50 transition"
                >
                    Post a Job
                </Link>
            </div>

            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold mb-2">For Candidates</h3>
                    <p className="text-gray-500">Build your profile and apply to top companies.</p>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold mb-2">For Employers</h3>
                    <p className="text-gray-500">Post jobs and find the best talent effortlessly.</p>
                </div>
                <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-xl font-bold mb-2">Real-time Updates</h3>
                    <p className="text-gray-500">Track your application status instantly.</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
