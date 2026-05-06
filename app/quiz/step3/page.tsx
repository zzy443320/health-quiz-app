'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useQuizStore } from '../../../store/useQuizStore';
import CardOption from '../../../components/CardOption';
import Button from '../../../components/Button';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Step3Page() {
  const router = useRouter();
  const { activity, setActivity, setCurrentStep } = useQuizStore();

  useEffect(() => {
    setCurrentStep(3);
  }, [setCurrentStep]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-8">
      <div className="max-w-md mx-auto">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-2xl font-bold text-gray-900">Step 3/3 · 运动习惯</h1>
          <p className="text-gray-500 mt-1">您目前的运动频率如何？</p>
        </motion.div>

        <motion.div
          className="space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <CardOption
              title="几乎不动"
              subtitle="久坐办公，很少运动"
              icon={<span>🛋️</span>}
              selected={activity === 'low'}
              onClick={() => setActivity('low')}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <CardOption
              title="每周 1-2 次"
              subtitle="偶尔运动，保持基本活力"
              icon={<span>🚶</span>}
              selected={activity === 'medium'}
              onClick={() => setActivity('medium')}
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <CardOption
              title="每周 3-4 次"
              subtitle="规律运动，身体状态良好"
              icon={<span>🏃</span>}
              selected={activity === 'high'}
              onClick={() => setActivity('high')}
            />
          </motion.div>

          <motion.div variants={itemVariants} className="pt-6">
            <Button
              onClick={() => router.push('/quiz/step4')}
              disabled={activity === null}
            >
              开始分析
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
