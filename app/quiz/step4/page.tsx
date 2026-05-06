'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import ProgressBar from '../../../components/ProgressBar';
import { useQuizStore } from '../../../store/useQuizStore';

const messages = [
  '正在分析您的 BMI...',
  '计算基础代谢率...',
  '评估体脂区间...',
  '生成个性化计划...',
];

export default function Step4Page() {
  const router = useRouter();
  const { setCurrentStep } = useQuizStore();
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    setCurrentStep(4);
  }, [setCurrentStep]);

  useEffect(() => {
    const startTime = Date.now();
    const duration = 3500;
    const messageInterval = 800;

    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(newProgress);

      const newMessageIndex = Math.min(
        Math.floor(elapsed / messageInterval),
        messages.length - 1
      );
      setMessageIndex(newMessageIndex);

      if (elapsed >= duration) {
        clearInterval(progressInterval);
        setTimeout(() => {
          router.push('/quiz/step5');
        }, 500);
      }
    }, 50);

    return () => clearInterval(progressInterval);
  }, [router]);

  return (
    <div className="min-h-screen bg-black/80 flex flex-col items-center justify-center px-4">
      <motion.div
        className="max-w-md w-full text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="w-24 h-24 mx-auto mb-6 relative">
            <motion.div
              className="absolute inset-0 border-4 border-[#165DFF] rounded-full"
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <motion.div
              className="absolute inset-2 bg-[#165DFF] rounded-full flex items-center justify-center"
              animate={{ scale: [1, 0.9, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </motion.div>
          </div>

          <h1 className="text-3xl font-bold text-white mb-2">正在为您生成专属方案</h1>
          <p className="text-gray-400">AI 智能分析中，请稍候...</p>
        </motion.div>

        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <ProgressBar progress={progress} className="h-3 rounded-full" />
          <p className="text-white mt-3 font-medium">{Math.round(progress)}%</p>
        </motion.div>

        <motion.div
          className="h-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <AnimatePresence mode="wait">
            <motion.p
              key={messageIndex}
              className="text-lg text-gray-300"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {messages[messageIndex]}
            </motion.p>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
