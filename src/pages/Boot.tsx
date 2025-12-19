import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export const Boot: React.FC = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/home');
        }, 2000); // 1.5s animation layout + buffer

        return () => clearTimeout(timer);
    }, [navigate]);

    return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 to-zinc-900 text-white overflow-hidden cursor-pointer" onClick={() => navigate('/home')}>
            <div className="relative flex flex-col items-center">
                {/* Logo/Name Scale In */}
                <motion.h1
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="text-5xl font-bold tracking-tight mb-2"
                >
                    SkillGap
                </motion.h1>

                {/* Underline Animation */}
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ delay: 0.5, duration: 0.8, ease: 'easeInOut' }}
                    className="h-1 bg-blue-500 rounded-full mb-4"
                />

                {/* Subtitle Fade In */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="text-lg text-zinc-400 font-light"
                >
                    Clarity before effort.
                </motion.p>
            </div>
        </div>
    );
};
