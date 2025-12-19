import React, { useEffect } from 'react';
import { useStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, Code, Database, Terminal, Settings } from 'lucide-react';
import { Role } from '../types';

export const Home: React.FC = () => {
    const { roles, fetchRoles, selectRole } = useStore();
    const navigate = useNavigate();

    useEffect(() => {
        fetchRoles();
    }, [fetchRoles]);

    const handleRoleSelect = async (role: Role) => {
        await selectRole(role);
        navigate('/analysis');
    };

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
        <div className="min-h-screen bg-zinc-950 text-white p-8 flex flex-col items-center relative overflow-hidden">
            {/* Background Accents */}
            <div className="absolute top-0 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

            <button
                onClick={() => navigate('/settings')}
                className="absolute top-8 right-8 p-3 text-zinc-400 hover:text-white hover:bg-white/5 rounded-full transition-all border border-transparent hover:border-white/10"
            >
                <Settings size={20} />
            </button>

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="w-full max-w-5xl z-10 pt-16"
            >
                <header className="mb-16 text-center space-y-4">
                    <motion.h1
                        variants={item}
                        className="text-5xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 pb-2"
                    >
                        SkillGap
                    </motion.h1>
                    <motion.p variants={item} className="text-xl text-zinc-400 max-w-2xl mx-auto font-light">
                        Discover what you're missing. Bridge the gap between your current skills and your dream role.
                    </motion.p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 px-4">
                    {roles.map((role) => (
                        <motion.button
                            key={role.id}
                            variants={item}
                            whileHover={{ scale: 1.02, y: -5 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => handleRoleSelect(role)}
                            className="glass-card flex flex-col items-start p-6 rounded-2xl text-left group h-full"
                        >
                            <div className="p-4 bg-zinc-800/50 rounded-xl mb-6 group-hover:bg-blue-500/20 transition-colors">
                                <div className="text-zinc-300 group-hover:text-blue-400 transition-colors">
                                    {role.name.includes('Data') ? <Database size={28} /> :
                                        role.name.includes('DevOps') ? <Terminal size={28} /> :
                                            <Code size={28} />}
                                </div>
                            </div>
                            <h3 className="text-2xl font-semibold mb-3 text-white/90 group-hover:text-white">{role.name}</h3>
                            <p className="text-sm text-zinc-500 leading-relaxed font-light">{role.description}</p>
                        </motion.button>
                    ))}

                    {/* Custom Role Option */}
                    <motion.button
                        variants={item}
                        whileHover={{ scale: 1.02, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                        className="glass-card flex flex-col items-start p-6 rounded-2xl text-left group h-full border-dashed border-zinc-700/50 hover:border-purple-500/30"
                    >
                        <div className="p-4 bg-zinc-800/50 rounded-xl mb-6 group-hover:bg-purple-500/20 transition-colors">
                            <div className="text-zinc-300 group-hover:text-purple-400 transition-colors">
                                <Briefcase size={28} />
                            </div>
                        </div>
                        <h3 className="text-2xl font-semibold mb-3 text-white/90 group-hover:text-white">Custom Role</h3>
                        <p className="text-sm text-zinc-500 leading-relaxed font-light">Paste a job description from LinkedIn, Indeed, or other platforms.</p>
                    </motion.button>
                </div>
            </motion.div>
        </div>
    );
};
