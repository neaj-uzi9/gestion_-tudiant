import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import './../css/input.css';

function Teacher() {
    const navigate = useNavigate();
    const [teacherName, setTeacherName] = useState('');
    const [teacherEmail, setTeacherEmail] = useState('');
    const [teacherMatiere, setTeacherMatiere] = useState('');
    const [teachersList, setTeachersList] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        loadTeachers();
    }, []);

    const loadTeachers = async () => {
        try {
            const data = await api.teachers.list();
            setTeachersList(data);
        } catch (err) {
            setError('Error loading teachers: ' + err.message);
        }
    };

    const handleAddOrUpdateTeacher = async (event) => {
        event.preventDefault();
        setError('');
        if (!teacherName || !teacherEmail) {
            setError('Name and email are required');
            return;
        }

        try {
            const data = { name: teacherName, email: teacherEmail, matiere: teacherMatiere };
            if (editingId !== null) {
                await api.teachers.update(editingId, data);
            } else {
                await api.teachers.create(data);
            }
            setTeacherName('');
            setTeacherEmail('');
            setTeacherMatiere('');
            setEditingId(null);
            loadTeachers();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleEditTeacher = (teacher) => {
        setTeacherName(teacher.name);
        setTeacherEmail(teacher.email);
        setTeacherMatiere(teacher.matiere);
        setEditingId(teacher.id);
    };

    const handleDeleteTeacher = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await api.teachers.remove(id);
                loadTeachers();
            } catch (err) {
                setError(err.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-b from-slate-700 to-slate-400">
            <section className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-5xl font-bold text-white mb-4">Teacher Page</h1>
                <p className="text-xl text-white mb-8">
                    Welcome to the teacher section. Here you can find all teacher-related information.
                </p>

                {error && <div className="bg-red-200 text-red-800 p-4 rounded-lg mb-4">{error}</div>}

                {/* Form to add or update teacher */}
                <form onSubmit={handleAddOrUpdateTeacher} className="mb-8">
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Teacher Name"
                            value={teacherName}
                            onChange={(e) => setTeacherName(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <input
                            type="email"
                            placeholder="Teacher Email"
                            value={teacherEmail}
                            onChange={(e) => setTeacherEmail(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <input
                            type="text"
                            placeholder="Matière"
                            value={teacherMatiere}
                            onChange={(e) => setTeacherMatiere(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        {editingId !== null ? 'Update Teacher' : 'Add Teacher'}
                    </button>
                </form>

                {/* Teachers List */}
                <div>
                    <h2 className="text-3xl font-bold text-white mb-4">Teachers List</h2>
                    <table className="w-full bg-white rounded-lg shadow">
                        <thead>
                            <tr className="border-b">
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">ID</th>
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">Name</th>
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">Email</th>
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">Matière</th>
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {teachersList.map((teacher) => (
                                <tr key={teacher.id} className="border-b">
                                    <td className="py-3 px-4 text-left text-gray-700">{teacher.id}</td> {/* Corrected ID display */}
                                    <td className="py-3 px-4 text-left text-gray-700">{teacher.name}</td>
                                    <td className="py-3 px-4 text-left text-gray-700">{teacher.email}</td>
                                    <td className="py-3 px-4 text-left text-gray-700">{teacher.matiere}</td>
                                    <td className="py-3 px-4 text-left text-gray-700">
                                        <button
                                            onClick={() => handleEditTeacher(teacher)}
                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition mr-4"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteTeacher(teacher.id)}
                                            className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <button onClick={() => navigate('/dashboard')} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition mt-8">
                    Go back
                </button>
            </section>
        </div>
    );
}

export default Teacher;
