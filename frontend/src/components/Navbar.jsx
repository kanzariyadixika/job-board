import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Briefcase, LogOut, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center h-16">
                    <Link to="/" className="flex items-center text-blue-600 font-bold text-xl">
                        <Briefcase className="mr-2" />
                        JobBoard
                    </Link>

                    <div className="flex items-center space-x-4">
                        <Link to="/jobs" className="text-gray-600 hover:text-blue-600">Jobs</Link>

                        {user ? (
                            <>
                                <Link to="/dashboard" className="text-gray-600 hover:text-blue-600">
                                    Dashboard
                                </Link>
                                <div className="flex items-center space-x-2">
                                    <span className="text-sm font-semibold text-gray-700">
                                        <User className="inline w-4 h-4 mr-1" />
                                        {user.name}
                                    </span>
                                    <button
                                        onClick={handleLogout}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <LogOut className="w-5 h-5" />
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-gray-600 hover:text-blue-600">Login</Link>
                                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
