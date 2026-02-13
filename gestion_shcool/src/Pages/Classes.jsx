import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import './../css/input.css';

function Classes() {
    const navigate = useNavigate();
    const [classList, setClassList] = useState([]);

    useEffect(() => {
        loadClasses();
    }, []);

    const loadClasses = async () => {
        try {
            const data = await api.classes.list();
            setClassList(data);
        } catch (err) {
            console.error('Error loading classes:', err.message);
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-b from-slate-700 to-slate-400">
            <section className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-5xl font-bold text-white mb-4">Classes (6th - 9th Grade)</h1>
                <p className="text-xl text-white mb-8">
                    View all classes and their student enrollment.
                </p>

                <div className="mt-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Class Overview</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {classList.map((classItem) => (
                            <div key={classItem.id} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition">
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">{classItem.name}</h3>
                                <p className="text-gray-600 mb-4">Grade: {classItem.level}</p>
                                <div className="bg-blue-600 text-white rounded-lg py-3 px-4">
                                    <p className="text-sm text-blue-100">Total Students</p>
                                    <p className="text-4xl font-bold">{classItem.studentCount || 0}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <button onClick={() => navigate('/dashboard')} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition mt-8">
                    Go back
                </button>
            </section>
        </div>
    );
}

export default Classes;