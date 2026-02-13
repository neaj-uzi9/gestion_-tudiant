import React, { useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import './../css/input.css';

function Subjects() {
    const navigate = useNavigate();
    const [subjectsName, setSubjectsName] = React.useState('');
    const [subjectsEffectif, setSubjectsEffectif] = React.useState('');
    const [subjectsList, setSubjectsList] = React.useState([]);
    const [editingId, setEditingId] = React.useState(null);
    const [error, setError] = React.useState('');

    useEffect(() => {
        loadSubjects();
    }, []);

    const loadSubjects = async () => {
        try {
            const data = await api.subjects.list();
            setSubjectsList(data);
        } catch (err) {
            setError('Error loading subjects: ' + err.message);
        }
    };

    const handleAddSubjects = async (event) => {
        event.preventDefault();
        setError('');
        if (!subjectsName || !subjectsEffectif) {
            setError('Subject and effectif are required');
            return;
        }
        try {
            const data = { schoolSubject: subjectsName, effectif: subjectsEffectif };
            if (editingId !== null) {
                await api.subjects.update(editingId, data);
            } else {
                await api.subjects.create(data);
            }
            setSubjectsName('');
            setSubjectsEffectif('');
            setEditingId(null);
            loadSubjects();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleEditSubjects = (subject) => {
        setSubjectsName(subject.schoolSubject);
        setSubjectsEffectif(subject.effectif);
        setEditingId(subject.id);
    };

    const handleDeleteSubjects = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await api.subjects.remove(id);
                loadSubjects();
            } catch (err) {
                setError(err.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-b from-slate-700 to-slate-400">
            <section className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-5xl font-bold text-white mb-4">Subjects Page</h1>
                <p className="text-xl text-white mb-8">
                    Welcome to the subjects section. Here you can find all subject-related information.
                </p>

                {error && <div className="bg-red-200 text-red-800 p-4 rounded-lg mb-4">{error}</div>}

                {/* Formulaire d'ajout de matières */}
                <form onSubmit={handleAddSubjects} className="mb-8">
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Subject"
                            value={subjectsName}
                            onChange={(e) => setSubjectsName(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Effectif"
                            value={subjectsEffectif}
                            onChange={(e) => setSubjectsEffectif(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        {editingId !== null ? 'Update Subject' : 'Add Subject'}
                    </button>
                </form>
                <br />

                {/* Liste des matières */}
                <div className="mt-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Subjects List</h2>
                    <table className="w-full mt-4 bg-white rounded-lg shadow">
                        <thead>
                            <tr className="border-b">
                                <th className="py-3 px-4 text-center text-gray-700 font-semibold">Subject</th>
                                <th className="py-3 px-4 text-center text-gray-700 font-semibold">Effectif</th>
                                <th className="py-3 px-4 text-center text-gray-700 font-semibold">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {subjectsList.map((subject) => (
                                <tr key={subject.id} className="border-b hover:bg-gray-100">
                                    <td className="py-3 px-4 text-center text-gray-800">{subject.schoolSubject}</td>
                                    <td className="py-3 px-4 text-center text-gray-800">{subject.effectif}</td>
                                    <td className="py-3 px-4 text-center text-gray-800">
                                        <button
                                            onClick={() => handleEditSubjects(subject)}
                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteSubjects(subject.id)}
                                            className="bg-red-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-700 transition ml-4"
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

export default Subjects;
