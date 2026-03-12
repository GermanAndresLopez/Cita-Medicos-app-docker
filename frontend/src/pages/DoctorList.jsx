import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const DoctorList = () => {
    const [doctors, setDoctors] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulated data
        const mockDoctors = [
            { id: 1, name: 'Dr. John Doe', specialty: 'Cardiología', phone: '123-456-7890', image: 'https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff&size=150' },
            { id: 2, name: 'Dra. Jane Smith', specialty: 'Pediatría', phone: '098-765-4321', image: 'https://ui-avatars.com/api/?name=Jane+Smith&background=06b6d4&color=fff&size=150' },
            { id: 3, name: 'Dr. Gregory House', specialty: 'Diagnóstico', phone: '555-0199', image: 'https://ui-avatars.com/api/?name=Gregory+House&background=14b8a6&color=fff&size=150' },
            { id: 4, name: 'Dra. Lisa Cuddy', specialty: 'Endocrinología', phone: '555-0200', image: 'https://ui-avatars.com/api/?name=Lisa+Cuddy&background=8b5cf6&color=fff&size=150' },
        ];

        setTimeout(() => {
            setDoctors(mockDoctors);
            setLoading(false);
        }, 600);
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <div className="w-16 h-16 relative">
                    <div className="absolute inset-0 rounded-full border-t-2 border-cyan-400 animate-spin"></div>
                    <div className="absolute inset-2 rounded-full border-r-2 border-indigo-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '0.7s' }}></div>
                </div>
                <p className="mt-4 text-slate-400 font-medium animate-pulse">Cargando especialistas...</p>
            </div>
        );
    }

    return (
        <div className="py-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
                <div>
                    <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400 tracking-tight">
                        Nuestro Equipo Médico
                    </h2>
                    <p className="text-slate-400 mt-2 text-lg">
                        Profesionales altamente capacitados a tu disposición
                    </p>
                </div>
                <Link to="/appointments/new" className="group relative px-6 py-3 font-semibold text-white rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] transition-all overflow-hidden flex items-center gap-2">
                    <span className="relative z-10">Nuevo Turno</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 relative z-10 transform group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {doctors.map((doctor, idx) => (
                    <div
                        key={doctor.id}
                        className="group bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden hover:bg-slate-800/60 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-1 relative"
                        style={{ animationDelay: `${idx * 100}ms` }}
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                        <div className="p-6 relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <img
                                    src={doctor.image}
                                    alt={doctor.name}
                                    className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-700 shadow-lg group-hover:border-cyan-500/50 transition-colors"
                                />
                                <span className="px-3 py-1 bg-indigo-500/10 text-indigo-400 text-xs font-bold rounded-full border border-indigo-500/20">
                                    {doctor.specialty}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-slate-100 mb-1 group-hover:text-cyan-400 transition-colors">
                                {doctor.name}
                            </h3>

                            <div className="flex items-center text-slate-400 mt-4 text-sm font-medium bg-slate-900/50 p-3 rounded-xl">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                                {doctor.phone}
                            </div>
                        </div>

                        <div className="px-6 py-4 bg-slate-900/40 border-t border-slate-700/50 flex justify-between items-center group-hover:bg-slate-900/60 transition-colors">
                            <span className="text-sm font-medium text-slate-400 group-hover:text-slate-300">Consultar agenda</span>
                            <Link
                                to="/appointments/new"
                                className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 group-hover:bg-cyan-500 group-hover:text-white transition-all shadow-lg"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transform group-hover:translate-x-0.5 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DoctorList;
