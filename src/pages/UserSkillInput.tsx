import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Plus, BarChart2, Star, X } from 'lucide-react';

export const UserSkillInput: React.FC = () => {
    const { userSkills, addUserSkill, fetchUserSkills } = useStore();
    const [newSkill, setNewSkill] = useState('');
    const [proficiency, setProficiency] = useState(2);
    const navigate = useNavigate();

    useEffect(() => {
        fetchUserSkills();
    }, [fetchUserSkills]);

    const handleAddSkill = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (newSkill.trim()) {
            await addUserSkill(newSkill.trim(), proficiency);
            setNewSkill('');
        }
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    return (
        <div className="min-h-screen bg-zinc-950 text-white p-8 pb-32 relative overflow-x-hidden">
            {/* Background Accents */}
            <div className="fixed top-20 left-20 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="max-w-4xl mx-auto z-10 relative"
            >
                <div className="flex justify-between items-center mb-8">
                    <button
                        onClick={() => navigate('/analysis')}
                        className="group flex items-center text-zinc-400 hover:text-white transition-colors"
                    >
                        <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back
                    </button>
                    <div className="text-right">
                        <span className="text-sm text-zinc-500 block">Step 2 of 3</span>
                        <div className="w-32 h-1 bg-zinc-800 rounded-full mt-2 overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "66%" }}
                                className="h-full bg-blue-500"
                            />
                        </div>
                    </div>
                </div>

                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
                        Profile Your Skills
                    </h1>
                    <p className="text-xl text-zinc-400">
                        Add the skills you currently possess to find your gaps.
                    </p>
                </div>

                {/* Input Section */}
                <motion.div className="glass-card rounded-2xl p-8 mb-12 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-emerald-500 to-blue-500 opacity-50" />

                    <form onSubmit={handleAddSkill} className="flex flex-col md:flex-row gap-6 items-end">
                        <div className="flex-1 w-full">
                            <label className="block text-sm font-medium text-zinc-400 mb-2 ml-1">Skill Name</label>
                            <input
                                type="text"
                                value={newSkill}
                                onChange={(e) => setNewSkill(e.target.value)}
                                placeholder="e.g. React, Python, Product Management..."
                                className="w-full bg-zinc-900/50 border border-zinc-700/50 rounded-xl px-5 py-4 text-white placeholder-zinc-600 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 outline-none transition-all text-lg"
                                autoFocus
                            />
                        </div>

                        <div className="w-full md:w-auto">
                            <label className="block text-sm font-medium text-zinc-400 mb-2 ml-1">Proficiency Level</label>
                            <div className="flex bg-zinc-900/50 p-1 rounded-xl border border-zinc-700/50">
                                {[1, 2, 3].map((level) => (
                                    <button
                                        key={level}
                                        type="button"
                                        onClick={() => setProficiency(level)}
                                        className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${proficiency === level
                                                ? 'bg-blue-600 text-white shadow-lg'
                                                : 'text-zinc-400 hover:text-white hover:bg-white/5'
                                            }`}
                                    >
                                        {level === 1 ? 'Beginner' : level === 2 ? 'Intermediate' : 'Advanced'}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={!newSkill.trim()}
                            className="bg-white text-zinc-900 hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center shadow-lg shadow-white/10 hover:scale-105 active:scale-95"
                        >
                            <Plus size={22} />
                        </button>
                    </form>
                </motion.div>

                {/* Skills List */}
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                    <BarChart2 className="text-emerald-400" size={24} />
                    Your Skill Set ({userSkills.length})
                </h3>

                {userSkills.length === 0 ? (
                    <div className="text-center py-12 border-2 border-dashed border-zinc-800 rounded-2xl opacity-50">
                        <p className="text-zinc-500">No skills added yet. Start typing above!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                        <AnimatePresence mode="popLayout">
                            {userSkills.map((skill) => (
                                <motion.div
                                    key={skill.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    className="group relative flex items-center justify-between p-5 bg-zinc-900/40 backdrop-blur-sm rounded-2xl border border-white/5 hover:border-white/10 transition-all hover:-translate-y-1"
                                >
                                    <div>
                                        <h3 className="font-semibold text-lg mb-1">{skill.skill}</h3>
                                        <div className="flex items-center gap-1">
                                            {[...Array(3)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    size={12}
                                                    className={`${i < skill.proficiency ? 'text-yellow-400 fill-yellow-400' : 'text-zinc-700'}`}
                                                />
                                            ))}
                                            <span className="text-xs text-zinc-500 ml-2 uppercase tracking-wider font-medium">
                                                {skill.proficiency === 3 ? 'Advanced' : skill.proficiency === 2 ? 'Intermediate' : 'Beginner'}
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-500/20 hover:text-red-400 rounded-lg transition-all"
                                        title="Remove skill"
                                    >
                                        <X size={18} />
                                    </button>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                )}

                {userSkills.length > 0 && (
                    <div className="flex justify-end mt-12">
                        <button
                            onClick={() => navigate('/gap-report')}
                            className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-xl font-bold text-white shadow-xl shadow-emerald-900/20 transition-all hover:scale-105"
                        >
                            Generate Gap Analysis <BarChart2 size={22} />
                        </button>
                    </div>
                )}
            </motion.div>
        </div>
    );
};
