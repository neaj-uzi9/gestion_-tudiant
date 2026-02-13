import React from "react";
import { useNavigate } from 'react-router-dom';
import './../css/input.css';
function Home() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-linear-to-b from-slate-800 to-slate-400 flex flex-col items-center justify-center">
            <section className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-5xl font-black text-black mb-4">
                    Welcome to School Management
                </h1>
                <p className="text-xl text-white mb-8">
                    Manage your school efficiently and effectively
                </p>
                <button onClick={() => navigate('/login')} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                    Get Started
                </button>

                <button onClick={() => navigate('/registration')} className="ml-4 bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition">
                    Register
                </button>
            </section>

        </div>

        
    );
}

export default Home;