import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Cpu, Save, RefreshCw } from 'lucide-react';

export const Settings: React.FC = () => {
    const navigate = useNavigate();
    const [model, setModel] = useState('llama3');
    const [ollamaUrl, setOllamaUrl] = useState('http://localhost:11434');
    const [status, setStatus] = useState<'idle' | 'checking' | 'connected' | 'error'>('idle');

    useEffect(() => {
        // Load settings from localStorage?
        const savedModel = localStorage.getItem('sg_model');
        const savedUrl = localStorage.getItem('sg_ollama_url');
        if (savedModel) setModel(savedModel);
        if (savedUrl) setOllamaUrl(savedUrl);
    }, []);

    const handleSave = () => {
        localStorage.setItem('sg_model', model);
        localStorage.setItem('sg_ollama_url', ollamaUrl);
        // Trigger generic alert or toast
        alert('Settings saved!');
    };

    const checkConnection = async () => {
        setStatus('checking');
        try {
            const isConnected = await window.ipcRenderer.invoke('llm:check-connection', { url: ollamaUrl });
            if (isConnected) {
                setStatus('connected');
            } else {
                setStatus('error');
            }
        } catch (e) {
            console.error(e);
            setStatus('error');
        }
    };

    return (
        <div className="min-h-screen bg-zinc-900 text-white p-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto"
            >
                <div className="flex items-center mb-8">
                    <button
                        onClick={() => navigate('/home')}
                        className="p-2 mr-4 bg-zinc-800 rounded-lg hover:bg-zinc-700 transition-colors"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <h1 className="text-3xl font-bold">Settings</h1>
                </div>

                <div className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-6 space-y-6">
                    <div>
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                            <Cpu size={24} className="text-blue-400" /> Local AI Configuration
                        </h2>
                        <p className="text-zinc-400 text-sm mb-6">
                            SkillGap uses Ollama running locally on your machine to provide intelligent insights while keeping your data private.
                        </p>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-2">Ollama URL</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={ollamaUrl}
                                        onChange={(e) => setOllamaUrl(e.target.value)}
                                        className="flex-1 bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                    <button
                                        onClick={checkConnection}
                                        className="px-4 bg-zinc-700 hover:bg-zinc-600 rounded-lg text-zinc-300"
                                        title="Check Connection"
                                    >
                                        <RefreshCw size={20} className={status === 'checking' ? 'animate-spin' : ''} />
                                    </button>
                                </div>
                                {status === 'connected' && <p className="text-green-500 text-xs mt-1">Connected to Ollama</p>}
                                {status === 'error' && <p className="text-red-500 text-xs mt-1">Could not connect. Is Ollama running?</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-2">Model Name</label>
                                <input
                                    type="text"
                                    value={model}
                                    onChange={(e) => setModel(e.target.value)}
                                    placeholder="e.g. llama3, mistral, phi3"
                                    className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                                <p className="text-xs text-zinc-500 mt-1">Make sure you have pulled this model via `ollama pull {model}`</p>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-zinc-700 flex justify-end">
                        <button
                            onClick={handleSave}
                            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition-all"
                        >
                            <Save size={20} /> Save Settings
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
