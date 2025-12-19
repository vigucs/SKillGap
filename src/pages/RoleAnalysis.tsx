import React, { useEffect } from 'react';
import { useStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, Target, Zap, Award } from 'lucide-react';

export const RoleAnalysis: React.FC = () => {
    const { selectedRole, roleSkills, loading } = useStore();
    const navigate = useNavigate();

    useEffect(() => {
        if (!selectedRole) {
            navigate('/');
        }
    }, [selectedRole, navigate]);

    if (!selectedRole) return null;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="min-h-screen bg-zinc-950 text-white p-8 pb-32 relative overflow-x-hidden">
            {/* Background Accents */}
            <div className="fixed top-20 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
            <div className="fixed bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="max-w-4xl mx-auto z-10 relative"
            >
                <button
                    onClick={() => navigate('/')}
                    className="group flex items-center text-zinc-400 hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Roles
                </button>

                <motion.div variants={item} className="mb-12 text-center md:text-left">
                    <div className="inline-block p-3 bg-blue-500/10 rounded-2xl mb-4 border border-blue-500/20">
                        <Target size={32} className="text-blue-400" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
                        {selectedRole.name}
                    </h1>
                    <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed">
                        {selectedRole.description}
                    </p>
                </motion.div>

                <motion.div variants={item} className="glass-card rounded-2xl p-8 mb-8">
                    <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                        <Zap className="text-yellow-400" size={24} />
                        Required Skills Matrix
                    </h2>

                    {loading ? (
                        <div className="flex items-center justify-center py-12">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500" />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {roleSkills.map((skill, index) => (
                                <motion.div
                                    key={skill.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    className={`relative group p-4 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${skill.importance === 3
                                        ? 'bg-red-500/5 border-red-500/20 hover:border-red-500/40 hover:shadow-[0_0_15px_rgba(239,68,68,0.1)]'
                                        : skill.importance === 2
                                            ? 'bg-yellow-500/5 border-yellow-500/20 hover:border-yellow-500/40 hover:shadow-[0_0_15px_rgba(234,179,8,0.1)]'
                                            : 'bg-blue-500/5 border-blue-500/20 hover:border-blue-500/40 hover:shadow-[0_0_15px_rgba(59,130,246,0.1)]'
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`p-1.5 rounded-lg ${skill.importance === 3 ? 'bg-red-500/10 text-red-400' :
                                            skill.importance === 2 ? 'bg-yellow-500/10 text-yellow-400' :
                                                'bg-blue-500/10 text-blue-400'
                                            }`}>
                                            <Award size={18} />
                                        </span>
                                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full ${skill.importance === 3 ? 'bg-red-500/10 text-red-400' :
                                            skill.importance === 2 ? 'bg-yellow-500/10 text-yellow-400' :
                                                'bg-blue-500/10 text-blue-400'
                                            }`}>
                                            {skill.importance === 3 ? 'Essential' :
                                                skill.importance === 2 ? 'Important' : 'Bonus'}
                                        </span>
                                    </div>
                                    <span className="font-semibold text-lg text-zinc-200 group-hover:text-white transition-colors block">
                                        {skill.skill}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </motion.div>
            </motion.div>

            {/* Floating Action Bar */}
            <motion.div
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                className="fixed bottom-8 left-0 right-0 flex justify-center z-50 px-4"
            >
                <div className="glass p-2 rounded-2xl flex items-center gap-4 pl-6 pr-2 shadow-2xl shadow-blue-900/20 border-white/10 bg-zinc-900/80">
                    <p className="text-zinc-400 text-sm hidden md:block">
                        Ready to assess your proficiency?
                    </p>
                    <button
                        onClick={() => navigate('/input')}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:scale-105"
                    >
                        Start Assessment <CheckCircle size={20} />
                    </button>
                </div>
            </motion.div>
        </div>
    );
};
