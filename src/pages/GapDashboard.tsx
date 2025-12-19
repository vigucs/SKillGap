import React, { useMemo, useState } from 'react';
import { useStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookOpen, AlertTriangle, CheckCircle, XCircle, Zap, Loader2, Sparkles } from 'lucide-react';
import { analyzeGaps } from '../utils/analysis';

export const GapDashboard: React.FC = () => {
    const { selectedRole, roleSkills, userSkills } = useStore();
    const navigate = useNavigate();

    const [explanation, setExplanation] = useState<{ skill: string, text: string } | null>(null);
    const [explainingSkill, setExplainingSkill] = useState<string | null>(null);
    const [expandedGap, setExpandedGap] = useState<string | null>(null);

    const gaps = useMemo(() => {
        return analyzeGaps(roleSkills, userSkills);
    }, [roleSkills, userSkills]);

    const stats = useMemo(() => {
        const total = gaps.length;
        if (total === 0) return { matched: 0, partial: 0, missing: 0, score: 0 };

        const matched = gaps.filter(g => g.status === 'matched').length;
        const partial = gaps.filter(g => g.status === 'partial').length;
        const missing = gaps.filter(g => g.status === 'missing').length;

        const score = Math.round(((matched + (partial * 0.5)) / total) * 100);
        return { matched, partial, missing, score };
    }, [gaps]);

    const handleExplain = async (skill: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setExplainingSkill(skill);
        try {
            const prompt = `Explain why ${skill} is important for a ${selectedRole?.name} role. Keep it concise (2-3 sentences).`;
            const model = localStorage.getItem('sg_model') || 'llama3';
            const url = localStorage.getItem('sg_ollama_url') || 'http://localhost:11434';

            const text = await window.ipcRenderer.invoke<string>('llm:generate', { prompt, model, url });
            setExplanation({ skill, text });
            setExpandedGap(skill);
        } catch (err) {
            console.error(err);
            setExplanation({ skill, text: 'Failed to generate explanation. Ensure Ollama is running.' });
        } finally {
            setExplainingSkill(null);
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
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />

            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="max-w-6xl mx-auto z-10 relative"
            >
                <button
                    onClick={() => navigate('/input')}
                    className="flex items-center text-zinc-400 hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft size={20} className="mr-2" /> Back to Profile
                </button>

                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">Gap Analysis</h1>
                        <p className="text-xl text-zinc-400">
                            Assessment for <span className="text-white font-semibold">{selectedRole?.name}</span>
                        </p>
                    </div>
                </div>

                {/* Dashboard Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                    {/* LEFT COLUMN: Stats & Action */}
                    <div className="lg:col-span-1 space-y-6">
                        {/* Score Card */}
                        <div className="glass-card rounded-3xl p-8 text-center relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl pointer-events-none" />
                            <h3 className="text-zinc-400 uppercase tracking-widest text-xs font-semibold mb-4">Readiness Score</h3>

                            <div className="relative inline-flex items-center justify-center">
                                <svg className="transform -rotate-90 w-48 h-48">
                                    <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-zinc-800" />
                                    <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent"
                                        strokeDasharray={2 * Math.PI * 88}
                                        strokeDashoffset={2 * Math.PI * 88 * (1 - stats.score / 100)}
                                        className="text-blue-500 transition-all duration-1000 ease-out"
                                    />
                                </svg>
                                <span className="absolute text-5xl font-bold">{stats.score}%</span>
                            </div>
                        </div>

                        {/* Breakdown Card */}
                        <div className="glass-card rounded-2xl p-6">
                            <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-6">Skill Breakdown</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center p-3 rounded-xl bg-green-500/5 border border-green-500/10">
                                    <div className="flex items-center text-green-400 font-medium">
                                        <CheckCircle size={20} className="mr-3" /> Matched
                                    </div>
                                    <span className="font-bold text-xl">{stats.matched}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 rounded-xl bg-yellow-500/5 border border-yellow-500/10">
                                    <div className="flex items-center text-yellow-400 font-medium">
                                        <AlertTriangle size={20} className="mr-3" /> Partial
                                    </div>
                                    <span className="font-bold text-xl">{stats.partial}</span>
                                </div>
                                <div className="flex justify-between items-center p-3 rounded-xl bg-red-500/5 border border-red-500/10">
                                    <div className="flex items-center text-red-400 font-medium">
                                        <XCircle size={20} className="mr-3" /> Missing
                                    </div>
                                    <span className="font-bold text-xl">{stats.missing}</span>
                                </div>
                            </div>
                        </div>

                        <button
                            onClick={() => navigate('/roadmap')}
                            className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl font-bold text-lg shadow-xl shadow-blue-500/20 flex items-center justify-center gap-3 transition-all hover:scale-[1.02] group"
                        >
                            <BookOpen size={24} className="group-hover:rotate-12 transition-transform" />
                            Generate Learning Plan
                        </button>
                    </div>

                    {/* RIGHT COLUMN: Detailed List */}
                    <div className="lg:col-span-2 space-y-4">
                        <h3 className="text-xl font-semibold mb-4 px-2 flex items-center gap-2">
                            <Sparkles size={20} className="text-blue-400" /> Detailed Assessment
                        </h3>
                        {gaps.map((gap) => (
                            <motion.div
                                key={gap.skill}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`glass-card rounded-xl p-5 border-l-4 transition-all ${gap.status === 'matched' ? 'border-l-green-500' :
                                        gap.status === 'partial' ? 'border-l-yellow-500' :
                                            'border-l-red-500'
                                    }`}
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex gap-4">
                                        <div className={`mt-1 p-2 rounded-lg ${gap.status === 'matched' ? 'bg-green-500/10 text-green-400' :
                                                gap.status === 'partial' ? 'bg-yellow-500/10 text-yellow-400' :
                                                    'bg-red-500/10 text-red-400'
                                            }`}>
                                            {gap.status === 'matched' ? <CheckCircle size={20} /> :
                                                gap.status === 'partial' ? <AlertTriangle size={20} /> :
                                                    <XCircle size={20} />}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg text-white mb-1 flex items-center gap-2">
                                                {gap.skill}
                                                <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full border ${gap.importance === 3 ? 'border-red-500/30 text-red-400' :
                                                        gap.importance === 2 ? 'border-yellow-500/30 text-yellow-400' :
                                                            'border-blue-500/30 text-blue-400'
                                                    }`}>
                                                    {gap.importance === 3 ? 'Essential' : gap.importance === 2 ? 'Important' : 'Bonus'}
                                                </span>
                                            </h4>
                                            <p className="text-zinc-400 text-sm">{gap.reason}</p>
                                        </div>
                                    </div>

                                    <button
                                        onClick={(e) => handleExplain(gap.skill, e)}
                                        disabled={explainingSkill === gap.skill}
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors border ${explanation?.skill === gap.skill
                                                ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                                                : 'bg-zinc-800 text-zinc-400 border-zinc-700 hover:text-white hover:border-zinc-500'
                                            }`}
                                    >
                                        {explainingSkill === gap.skill ? <Loader2 size={12} className="animate-spin" /> : <Zap size={12} />}
                                        {explanation?.skill === gap.skill ? 'Re-analyze' : 'Why this skill?'}
                                    </button>
                                </div>

                                <AnimatePresence>
                                    {explanation?.skill === gap.skill && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0, marginTop: 0 }}
                                            animate={{ height: 'auto', opacity: 1, marginTop: 16 }}
                                            exit={{ height: 0, opacity: 0, marginTop: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-xl relative">
                                                <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/50" />
                                                <div className="flex items-start gap-3">
                                                    <div className="p-1 bg-blue-500/20 rounded text-blue-400 mt-0.5">
                                                        <Sparkles size={14} />
                                                    </div>
                                                    <div>
                                                        <p className="text-blue-100 text-sm leading-relaxed">
                                                            {explanation.text}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
