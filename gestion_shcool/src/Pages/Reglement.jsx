import React from "react";
import { useNavigate } from 'react-router-dom';
import './../css/input.css';

function Reglement() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-linear-to-b from-slate-700 to-slate-400">
            <section className="container mx-auto px-4 py-16 text-center">
                <h1 className="text-5xl font-bold text-white mb-4">Classes Page</h1>
                <p className="text-3xl font-bold text-white mb-8">
                    <h1>Règlement Intérieur de l'École</h1>
                </p>
                <div className="text-left">
                    <p className="text-2xl font-bold text-white mb-8">
                        Article 1 : Respect et Courtoisie
                    </p>
                    <p className="text-xl text-white mb-8">
                        Tous les membres de la communauté scolaire doivent faire preuve de respect et de courtoisie envers les autres, y compris les élèves, le personnel enseignant et administratif.
                    </p>
                    <p className="text-2xl font-bold text-white mb-8">
                        Article 2 : Ponctualité
                    </p>
                    <p className="text-xl text-white mb-8">
                        Les élèves sont tenus d'arriver à l'heure pour les cours et les activités scolaires. Les retards répétés peuvent entraîner des sanctions disciplinaires.
                    </p>
                    <p className="text-2xl font-bold text-white mb-8">
                        Article 3 : Tenue Vestimentaire
                    </p>
                    <p className="text-xl text-white mb-8">
                        Une tenue vestimentaire appropriée est exigée pendant les heures de cours. Les vêtements offensants ou inappropriés ne sont pas autorisés.
                    </p>
                    <p className="text-2xl font-bold text-white mb-8">
                        Article 4 : Utilisation des Appareils Électroniques
                    </p>
                    <p className="text-xl text-white mb-8">
                        L'utilisation des téléphones portables et autres appareils électroniques est interdite pendant les heures de cours, sauf autorisation spéciale de l'enseignant.
                    </p>
                    <p className="text-2xl font-bold text-white mb-8">
                        Article 5 : Propreté et Entretien
                    </p>
                    <p className="text-xl text-white mb-8">
                        Les élèves sont responsables de maintenir la propreté de leurs espaces de travail et des installations scolaires. Le respect de l'environnement scolaire est essentiel.
                    </p>
                    <p className="text-2xl font-bold text-white mb-8">
                        Article 6 : Comportement en Ligne
                    </p>
                    <p className="text-xl text-white mb-8">
                        Le respect des autres s'étend également au comportement en ligne. Le harcèlement, l'intimidation ou toute forme de comportement inapproprié sur les plateformes numériques sont strictement interdits.
                    </p>
                    <p className="text-2xl font-bold text-white mb-8">
                        Article 7 : Sanctions Disciplinaires
                    </p>
                    <p className="text-xl text-white mb-8">
                        Toute violation du règlement intérieur peut entraîner des sanctions disciplinaires, allant de l'avertissement à l'exclusion temporaire ou permanente de l'école, en fonction de la gravité de l'infraction.
                    </p>
                    
                    <p className="text-xl text-white mb-8">
                        Ce règlement intérieur vise à créer un environnement scolaire sûr, respectueux et propice à l'apprentissage pour tous les membres de la communauté éducative.
                    </p>
                </div>
                <button onClick={() => navigate('/dashboard')} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                    Go back
                </button>
            </section>
        </div>
    );
}

export default Reglement;