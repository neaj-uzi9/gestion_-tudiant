import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from '../utils/api';
import './../css/input.css';

const Absences = () => {
    const navigate = useNavigate();
    const [absenceStudentId, setAbsenceStudentId] = React.useState('');
    const [absenceDate, setAbsenceDate] = React.useState('');
    const [absenceReason, setAbsenceReason] = React.useState('');
    const [absencesList, setAbsencesList] = React.useState([]);
    const [editingId, setEditingId] = React.useState(null);
    const [error, setError] = React.useState('');

    useEffect(() => {
        loadAbsences();
    }, []);

    const loadAbsences = async () => {
        try {
            const data = await api.absences.list();
            setAbsencesList(data);
        } catch (err) {
            setError('Error loading absences: ' + err.message);
        }
    };

    const handleAddAbsence = async (event) => {
        event.preventDefault();
        setError('');
        if (!absenceStudentId || !absenceDate) {
            setError('Student ID and date are required');
            return;
        }
        try {
            const data = { studentId: absenceStudentId, date: absenceDate, reason: absenceReason };
            if (editingId !== null) {
                await api.absences.update(editingId, data);
            } else {
                await api.absences.create(data);
            }
            setAbsenceStudentId('');
            setAbsenceDate('');
            setAbsenceReason('');
            setEditingId(null);
            loadAbsences();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleEditAbsence = (absence) => {
        setAbsenceStudentId(absence.studentId);
        setAbsenceDate(absence.date);
        setAbsenceReason(absence.reason);
        setEditingId(absence.id);
    };

    const handleDeleteAbsence = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await api.absences.remove(id);
                loadAbsences();
            } catch (err) {
                setError(err.message);
            }
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-b from-slate-700 to-slate-400">
            <section className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-5xl font-bold text-white mb-4">Absences Page</h1>
                <p className="text-xl text-white mb-8">
                    Here you can manage and view student absences.
                </p>

                {error && <div className="bg-red-200 text-red-800 p-4 rounded-lg mb-4">{error}</div>}

                {/* Formulaire d'ajout d'absence */}
                <form onSubmit={handleAddAbsence} className="mb-8">
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Student ID"
                            value={absenceStudentId}
                            onChange={(e) => setAbsenceStudentId(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <input
                            type="date"
                            value={absenceDate}
                            onChange={(e) => setAbsenceDate(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Reason"
                            value={absenceReason}
                            onChange={(e) => setAbsenceReason(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        {editingId !== null ? 'Update Absence' : 'Add Absence'}
                    </button>
                </form>

                {/* Liste des absences */}
                <div className="overflow-x-auto">
                    <h2 className="text-2xl font-bold text-white mb-4">Absences List</h2>
                    <table className="w-full bg-white rounded-lg shadow">
                        <thead>
                            <tr className="border-b">
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">Student ID</th>
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">Date</th>
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">Reason</th>
                                <th className="py-3 px-4 text-left text-gray-700 font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {absencesList.map((absence) => (
                                <tr key={absence.id} className="border-b hover:bg-gray-100">
                                    <td className="py-3 px-4 text-gray-800">{absence.studentId}</td>
                                    <td className="py-3 px-4 text-gray-800">{absence.date}</td>
                                    <td className="py-3 px-4 text-gray-800">{absence.reason}</td>
                                    <td className="py-3 px-4 text-gray-700">
                                        <button
                                            onClick={() => handleEditAbsence(absence)}
                                            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition mr-4"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDeleteAbsence(absence.id)}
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

export default Absences;