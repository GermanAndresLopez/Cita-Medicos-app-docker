import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const CreateAppointment = () => {
    const [doctorId, setDoctorId] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [success, setSuccess] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call for now since backend route is boilerplate
        // await api.post('/appointments', { doctorId, date, time });

        setTimeout(() => {
            setSuccess(true);
            setIsLoading(false);
            setTimeout(() => {
                navigate('/doctors');
            }, 2000);
        }, 1200);
    };

    return (
        <div className="py-8 flex justify-center items-center min-h-[80vh]">
            <div className="w-full max-w-2xl relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none"></div>

                <div className="backdrop-blur-xl bg-slate-800/50 p-8 sm:p-10 rounded-3xl border border-slate-700/50 shadow-2xl relative z-10 overflow-hidden">
                    <div className="mb-8 border-b border-slate-700/50 pb-6">
                        <Link to="/doctors" className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-cyan-400 mb-6 transition-colors group">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2 transform group-hover:-translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                            </svg>
                            Volver a especialistas
                        </Link>
                        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-indigo-400">
                            Agendar Nuevo Turno
                        </h2>
                        <p className="mt-2 text-slate-400">Completa los datos para confirmar tu cita médica</p>
                    </div>

                    {success ? (
                        <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-8 text-center animate-pulse">
                            <div className="mx-auto w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold text-green-400 mb-2">¡Turno Confirmado!</h3>
                            <p className="text-slate-400">Redirigiendo al listado de médicos...</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">Especialidad / Médico</label>
                                <div className="relative">
                                    <select
                                        className="w-full px-4 py-3 bg-slate-900/60 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all text-slate-100 appearance-none shadow-inner"
                                        value={doctorId}
                                        onChange={(e) => setDoctorId(e.target.value)}
                                        required
                                    >
                                        <option value="" className="bg-slate-800 text-slate-400">-- Selecciona un profesional --</option>
                                        <option value="1" className="bg-slate-800">Dr. John Doe (Cardiología)</option>
                                        <option value="2" className="bg-slate-800">Dra. Jane Smith (Pediatría)</option>
                                        <option value="3" className="bg-slate-800">Dr. Gregory House (Diagnóstico)</option>
                                        <option value="4" className="bg-slate-800">Dra. Lisa Cuddy (Endocrinología)</option>
                                    </select>
                                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-slate-500">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Fecha</label>
                                    <div className="relative">
                                        <input
                                            type="date"
                                            className="w-full px-4 py-3 bg-slate-900/60 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all text-slate-100 shadow-inner [color-scheme:dark]"
                                            value={date}
                                            onChange={(e) => setDate(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-300 mb-2">Hora</label>
                                    <div className="relative">
                                        <input
                                            type="time"
                                            className="w-full px-4 py-3 bg-slate-900/60 border border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all text-slate-100 shadow-inner [color-scheme:dark]"
                                            value={time}
                                            onChange={(e) => setTime(e.target.value)}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 mt-8 border-t border-slate-700/50">
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className={`w-full relative group overflow-hidden bg-gradient-to-r from-indigo-500 to-cyan-500 text-white py-4 px-6 rounded-xl transition-all duration-300 font-bold text-lg shadow-[0_0_20px_rgba(99,102,241,0.4)] flex justify-center items-center ${isLoading ? 'opacity-80 cursor-not-allowed' : 'hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] hover:scale-[1.01] active:scale-[0.99]'}`}
                                >
                                    {isLoading ? (
                                        <div className="flex items-center">
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Procesando...
                                        </div>
                                    ) : (
                                        <div className="flex items-center">
                                            Confirmar Turno
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2 transform group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                    )}
                                    {!isLoading && <div className="absolute inset-0 h-full w-full object-cover group-hover:bg-white/10 transition-colors pointer-events-none"></div>}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CreateAppointment;
