import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import './../css/input.css';
import api from '../utils/api';

function Students() {
    const navigate = useNavigate();
    const [studentName, setStudentName] = useState('');
    const [studentClass, setStudentClass] = useState('');
    const [studentsList, setStudentsList] = useState([]);
    const [classList, setClassList] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);

    const loadStudents = async () => {
        try {
            setLoading(true);
            const data = await api.students.list();
            setStudentsList(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error('Failed to load students', err.message);
        } finally {
            setLoading(false);
        }
    };

    const loadClasses = async () => {
        try {
            const data = await api.classes.list();
            setClassList(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error('Failed to load classes', err.message);
        }
    };

    useEffect(() => { 
        loadStudents();
        loadClasses();
    }, []);

    const handleAddOrUpdateStudent = async (event) => {
        event.preventDefault();
        if (!studentName) return;
        try {
            if (editingId) {
                await api.students.update(editingId, { name: studentName, class: studentClass });
            } else {
                await api.students.create({ name: studentName, class: studentClass });
            }
            setStudentName('');
            setStudentClass('');
            setEditingId(null);
            loadStudents();
        } catch (err) {
            console.error('Save error', err.message);
        }
    };

    const handleEditStudent = (student) => {
        setStudentName(student.name || '');
        setStudentClass(student.class || '');
        setEditingId(student.id);
    };

    const handleDeleteStudent = async (id) => {
        if (!confirm('Supprimer cet étudiant ?')) return;
        try {
            await api.students.remove(id);
            await loadStudents();
        } catch (err) {
            console.error('Delete error', err.message);
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-b from-slate-700 to-slate-400">
            <section className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-5xl font-bold text-white mb-4">Students Page</h1>
                <p className="text-xl text-white mb-8">
                    Welcome to the students section. Here you can find all student-related information.
                </p>

                <div>
                    <h2 className="text-3xl font-bold text-white mb-4">Student List</h2>
                    {loading ? (
                        <div className="text-white">Loading...</div>
                    ) : (
                        <table className="w-full bg-white rounded-lg shadow overflow-hidden">
                            <thead>
                                <tr className="bg-gray-500">
                                    <th className="py-3 px-4 text-left text-white font-semibold">Name</th>
                                        <th className="py-3 px-4 text-left text-white font-semibold">Class</th>
                                    <th className="py-3 px-4 text-left text-white font-semibold">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {studentsList.map((student) => (
                                    <tr key={student.id} className="border-b">
                                        <td className="py-3 px-4 text-left text-gray-700">{student.name}</td>
                                        <td className="py-3 px-4 text-left text-gray-700">{student.class || '—'}</td>
                                        <td className="py-3 px-4 text-left text-gray-700">
                                            <button
                                                onClick={() => handleEditStudent(student)}
                                                className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition mr-4"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDeleteStudent(student.id)}
                                                className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                <form onSubmit={handleAddOrUpdateStudent} className="mb-8 mt-8 max-w-md mx-auto">
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Student Name"
                            value={studentName}
                            onChange={(e) => setStudentName(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <select
                            value={studentClass}
                            onChange={(e) => setStudentClass(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Select a class...</option>
                            {classList.map((cls) => (
                                <option key={cls.id} value={cls.name}>
                                    {cls.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        {editingId ? 'Update Student' : 'Add Student'}
                    </button>
                </form>

                <button onClick={() => navigate('/dashboard')} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                    Go back
                </button>
            </section>
        </div>
    );
}

export default Students;