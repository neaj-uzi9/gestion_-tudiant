import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from '../utils/api';
import './../css/input.css';

const Notes = () => {
    const navigate = useNavigate();
    const [noteStudentId, setNoteStudentId] = React.useState('');
    const [noteSubject, setNoteSubject] = React.useState('');
    const [noteGrade, setNoteGrade] = React.useState('');
    const [notesList, setNotesList] = React.useState([]);
    const [editingId, setEditingId] = React.useState(null);
    const [error, setError] = React.useState('');

    useEffect(() => {
        loadNotes();
    }, []);

    const loadNotes = async () => {
        try {
            const data = await api.notes.list();
            setNotesList(data);
        } catch (err) {
            setError('Error loading notes: ' + err.message);
        }
    };

    const handleAddNotes = async (event) => {
        event.preventDefault();
        setError('');
        if (!noteStudentId || !noteSubject || !noteGrade) {
            setError('Student ID, subject and grade are required');
            return;
        }
        try {
            const data = { studentId: noteStudentId, subject: noteSubject, grade: parseFloat(noteGrade) };
            if (editingId !== null) {
                await api.notes.update(editingId, data);
            } else {
                await api.notes.create(data);
            }
            setNoteStudentId('');
            setNoteSubject('');
            setNoteGrade('');
            setEditingId(null);
            loadNotes();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleEditNotes = (note) => {
        setNoteStudentId(note.studentId);
        setNoteSubject(note.subject);
        setNoteGrade(note.grade);
        setEditingId(note.id);
    };

    const handleDeleteNotes = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await api.notes.remove(id);
                loadNotes();
            } catch (err) {
                setError(err.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-b from-slate-700 to-slate-400">
            <section className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-5xl font-bold text-white mb-4">Notes Page</h1>
                <p className="text-xl text-white mb-8">
                    Here you can manage and view student notes.
                </p>

                {error && <div className="bg-red-200 text-red-800 p-4 rounded-lg mb-4">{error}</div>}

                {/* Formulaire d'ajout de notes */}
                <form onSubmit={handleAddNotes} className="mb-8">
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Student ID"
                            value={noteStudentId}
                            onChange={(e) => setNoteStudentId(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Subject"
                            value={noteSubject}
                            onChange={(e) => setNoteSubject(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <input
                            type="number"
                            placeholder="Grade"
                            value={noteGrade}
                            onChange={(e) => setNoteGrade(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            step="0.01"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        {editingId !== null ? 'Update Note' : 'Add Note'}
                    </button>
                </form>

                {/* Liste des notes */}
                <div className="mt-8">
                    <h2 className="text-2xl font-bold text-white mb-4">Notes List</h2>
                    <table className="w-full mt-4 bg-white rounded-lg shadow">
                        <thead>
                            <tr className="border-b">
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">Student ID</th>
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">Subject</th>
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">Grade</th>
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {notesList.map((note) => (
                                <tr key={note.id} className="border-b hover:bg-gray-100">
                                    <td className="py-3 px-4 text-left text-gray-800">{note.studentId}</td>
                                    <td className="py-3 px-4 text-left text-gray-800">{note.subject}</td>
                                    <td className="py-3 px-4 text-left text-gray-800">{note.grade}</td>
                                    <td className="py-3 px-4 text-left text-gray-700">
                                        <button
                                            onClick={() => handleEditNotes(note)}
                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteNotes(note.id)}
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

export default Notes;