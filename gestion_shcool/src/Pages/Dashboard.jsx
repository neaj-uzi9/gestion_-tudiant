import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './../css/input.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const SchoolManagementSystem = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) return navigate('/login');

        fetch(`${API}/api/dashboard`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(async res => {
                if (res.status === 401) throw new Error('Unauthorized');
                const data = await res.json();
                setStats(data.stats || null);
            })
            .catch(() => {
                localStorage.removeItem('token');
                navigate('/login');
            })
            .finally(() => setLoading(false));
    }, [navigate]);

    if (loading) return <div className="p-8 text-center">Loading...</div>;

    if (!stats) return null;

    return (
        <div className="min-h-screen bg-linear-to-b from-slate-700 to-slate-400">
            <header className="py-8 text-center">
                <h1 className="text-5xl font-bold text-white mb-2">École Management System</h1>
                <p className="text-xl text-gray-300">Bienvenue dans votre système de gestion scolaire</p>
                <p className="text-gray-400">02/12/202 11:32</p>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-4 gap-6">
                <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                    <h2 className="text-4xl font-bold text-blue-600 mb-2">{stats.students}</h2>
                    <button onClick={() => navigate('/students')} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Étudiants
                    </button>
                    <p className="text-gray-500">Actuellement inscrits</p>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                    <h2 className="text-4xl font-bold text-blue-600 mb-2">{stats.teachers}</h2>
                    <button onClick={() => navigate('/teacher')} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Enseignants
                    </button>
                    <p className="text-gray-500">En activité</p>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                    <h2 className="text-4xl font-bold text-blue-600 mb-2">{stats.classes}</h2>
                    <button onClick={() => navigate('/classes')} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Classes
                    </button>
                    <p className="text-gray-500">Actives</p>
                </div>
                <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                    <h2 className="text-4xl font-bold text-blue-600 mb-2">{stats.subjects}</h2>
                    <button onClick={() => navigate('/subjects')} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Matières
                    </button>
                    <p className="text-gray-500">Enseignées</p>
                </div>
                </div>

                

                {/* Éléments existants du dashboard */}

                <div className="grid grid-cols-4 gap-6 mt-8">
                    <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                        <h2 className="text-4xl font-bold text-green-600 mb-2">Absences</h2>
                        <button onClick={() => navigate('/absences')} className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition">
                        Accéder
                        </button>
                    </div>
                    
                    <div className="bg-white rounded-lg shadow-lg p-6 text-center">
                        <h2 className="text-4xl font-bold text-blue-600 mb-2">Notes</h2>
                        <button onClick={() => navigate('/notes')} className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Accéder
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SchoolManagementSystem;
