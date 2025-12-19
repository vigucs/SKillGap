import React, { useMemo, useState } from 'react';
import { useStore } from '../store';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle, ArrowRight, Zap, Loader2 } from 'lucide-react';
import { analyzeGaps } from '../utils/analysis';
import { generateRoadmap } from '../utils/roadmap';

export const Roadmap: React.FC = () => {
    const { roleSkills, userSkills } = useStore();
    const navigate = useNavigate();

    const [explanation, setExplanation] = useState<{ stepId: string, text: string } | null>(null);
    const [explainingStep, setExplainingStep] = useState<string | null>(null);

    const steps = useMemo(() => {
        const gaps = analyzeGaps(roleSkills, userSkills);
        return generateRoadmap(gaps);
    }, [roleSkills, userSkills]);

    const handleExplain = async (stepId: string, skill: string) => {
        setExplainingStep(stepId);
        try {
            const prompt = `Provide a concise learning plan (3 bullet points) for mastering ${skill}.`;
            const model = localStorage.getItem('sg_model') || 'llama3';
            const url = localStorage.getItem('sg_ollama_url') || 'http://localhost:11434';

            const text = await window.ipcRenderer.invoke<string>('llm:generate', { prompt, model, url });
            setExplanation({ stepId, text });
        } catch (err) {
            console.error(err);
            setExplanation({ stepId, text: 'Failed to generate plan. Ensure Ollama is running.' });
        } finally {
            setExplainingStep(null);
        }
    };

    return (
        <div className="min-h-screen bg-zinc-900 text-white p-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
            >
                <button
                    onClick={() => navigate('/gap-report')}
                    className="flex items-center text-zinc-400 hover:text-white mb-6 transition-colors"
                >
                    <ArrowLeft size={20} className="mr-2" /> Back to Analysis
                </button>

                <h1 className="text-4xl font-bold mb-2">Your Learning Roadmap</h1>
                <p className="text-zinc-400 mb-8">A step-by-step guide to bridging your skill gaps.</p>

                {steps.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 bg-zinc-800/30 rounded-xl border border-dashed border-zinc-700">
                        <CheckCircle size={48} className="text-green-500 mb-4" />
                        <h2 className="text-2xl font-bold mb-2">You're All Set!</h2>
                        <p className="text-zinc-500">No major skill gaps found. You are ready for this role!</p>
                    </div>
                ) : (
                    <div className="relative border-l-2 border-zinc-800 ml-4 space-y-8 pb-12">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="relative pl-8"
                            >
                                <div className="absolute -left-[9px] top-0 bg-zinc-900 p-1">
                                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                                </div>

                                <div className="bg-zinc-800/50 border border-zinc-700/50 rounded-xl p-6 hover:border-blue-500/30 transition-all">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="text-xl font-bold text-white">{step.title}</h3>
                                        <span className="text-xs px-2 py-1 bg-blue-500/10 text-blue-400 rounded-full uppercase tracking-wider">
                                            Step {index + 1}
                                        </span>
                                    </div>
                                    <p className="text-zinc-400 mb-4">{step.description}</p>

                                    <div className="flex gap-4">
                                        {/* Placeholder for resources */}
                                        <button className="text-sm font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1">
                                            View Resources <ArrowRight size={16} />
                                        </button>

                                        <button
                                            onClick={() => handleExplain(step.id, step.skill)}
                                            disabled={explainingStep === step.id}
                                            className="text-sm font-semibold text-purple-400 hover:text-purple-300 flex items-center gap-1 disabled:opacity-50 transition-colors"
                                        >
                                            {explainingStep === step.id ? <Loader2 size={16} className="animate-spin" /> : <Zap size={16} />}
                                            {explanation?.stepId === step.id ? 'Get New Plan' : 'Generate Study Plan'}
                                        </button>
                                    </div>

                                    {explanation?.stepId === step.id && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            className="mt-4 p-4 bg-purple-500/10 rounded-lg text-sm text-purple-200 border border-purple-500/20"
                                        >
                                            <span className="font-bold block mb-2">🤖 Suggested Plan:</span>
                                            <div className="whitespace-pre-wrap">{explanation.text}</div>
                                        </motion.div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </motion.div>
        </div>
    );
};
