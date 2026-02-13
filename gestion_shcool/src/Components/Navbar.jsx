import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <header className="bg-linear-to-r from-indigo-600 to-purple-600 text-white shadow-xl sticky top-0 z-50">
            <div className="container mx-auto px-6 py-5 flex justify-between items-center">
                <a href="/" className="text-3xl font-bold tracking-wide hover:text-indigo-200 transition duration-300">
                    📚 SchoolHub
                </a>
                <nav>
                    <ul className="flex gap-8 items-center">
                        <li><a href="/" className="font-medium hover:text-indigo-200 transition duration-300">Accueil</a></li>
                        <li><a href="/reglement" className="font-medium hover:text-indigo-200 transition duration-300">Règlement</a></li>
                        {token && <li><a href="/students" className="font-medium hover:text-indigo-200 transition duration-300">Étudiants</a></li>}
                        {token && <li><a href="/dashboard" className="font-medium hover:text-indigo-200 transition duration-300">Dashboard</a></li>}
                        {!token && (
                            <li>
                                <button onClick={() => navigate('/login')} className="bg-white text-indigo-600 px-6 py-2 rounded-lg font-semibold hover:bg-indigo-50 transition duration-300 shadow-md">
                                    Connexion
                                </button>
                            </li>
                        )}
                        {token && (
                            <li>
                                <button onClick={handleLogout} className="bg-red-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-red-600 transition duration-300 shadow-md">
                                    Déconnexion
                                </button>
                            </li>
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;