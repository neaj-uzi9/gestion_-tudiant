import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import './../css/input.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000';

function Register() {
    const navigate = useNavigate();
    const [selectedRole, setSelectedRole] = useState('');
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleRoleChange = (event) => {
        setSelectedRole(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        setError(''); // Réinitialiser les erreurs

        // Vérification des champs requis
        if (!fullName || !email || !selectedRole || !password || !confirmPassword) {
            setError('Tous les champs sont obligatoires.');
            return;
        }

        // Validation de l'email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            setError('Veuillez entrer une adresse email valide.');
            return;
        }

        // Vérification des mots de passe
        if (password !== confirmPassword) {
            setError('Les mots de passe ne correspondent pas.');
            return;
        }

        // Send register request to backend
        fetch(`${API}/api/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: fullName, email, password })
        })
            .then(async res => {
                const data = await res.json();
                if (!res.ok) throw new Error(data.message || 'Registration failed');
                // store token and navigate to dashboard
                if (data.token) localStorage.setItem('token', data.token);
                navigate('/dashboard');
            })
            .catch(err => setError(err.message || 'Registration error'));

        // Réinitialiser le formulaire après la soumission
        setFullName('');
        setEmail('');
        setSelectedRole('');
        setPassword('');
        setConfirmPassword('');

        
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-b from-slate-700 to-slate-400">
            <div className="  bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Create Your Account</h2>
                {error && <p className="text-red-500 mb-4">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="name">Full Name</label>
                        <input
                            type="text"
                            id="name"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your full name"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Enter your email"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="role">Select Role</label>
                        <select
                            id="role"
                            value={selectedRole}
                            onChange={handleRoleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">-- Select a role --</option>
                            <option value="francais">Français</option>
                            <option value="mathematiques">Mathématiques</option>
                            <option value="anglais">Anglais</option>
                            <option value="science_physique">Science Physique</option>
                            <option value="svt">SVT</option>
                            <option value="sport">Sport</option>
                            <option value="histoire_geographie">Histoire Géographie</option>
                            <option value="philosophie">Philosophie</option>
                        </select>
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 mb-2" htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Create a password"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 mb-2" htmlFor="confirm-password">Confirm Password</label>
                        <input
                            type="password"
                            id="confirm-password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Confirm your password"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="inline-flex items-center">
                            <input type="checkbox" className="form-checkbox h-5 w-5 text-blue-600" />
                            <span className="ml-2 text-gray-700">I agree to the <a href="#" className="text-blue-600 hover:underline">Terms and Conditions</a></span>
                        </label>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        Register
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Register;
