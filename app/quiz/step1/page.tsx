'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useQuizStore } from '../../../store/useQuizStore';
import CardOption from '../../../components/CardOption';
import Button from '../../../components/Button';
import { useEffect } from 'react';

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

export default function Step1Page() {
  const router = useRouter();
  const { gender, goal, setGender, setGoal, setCurrentStep } = useQuizStore();

  useEffect(() => {
    setCurrentStep(1);
  }, [setCurrentStep]);

  const canProceed = gender !== null && goal !== null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-8">
      <div className="max-w-md mx-auto">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-2xl font-bold text-gray-900">Step 1/3 · 基本信息</h1>
          <p className="text-gray-500 mt-1">选择您的性别和健身目标</p>
        </motion.div>

        <motion.div
          className="space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <h2 className="text-lg font-semibold text-gray-800 mb-3">性别</h2>
            <div className="grid grid-cols-2 gap-3">
              <CardOption
                title="男"
                icon={<span>👨</span>}
                selected={gender === 'male'}
                onClick={() => setGender('male')}
              />
              <CardOption
                title="女"
                icon={<span>👩</span>}
                selected={gender === 'female'}
                onClick={() => setGender('female')}
              />
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h2 className="text-lg font-semibold text-gray-800 mb-3">健身目标</h2>
            <div className="grid grid-cols-1 gap-3">
              <CardOption
                title="减脂"
                subtitle="降低体脂率，塑造轻盈体态"
                icon={<span>🔥</span>}
                selected={goal === 'fatLoss'}
                onClick={() => setGoal('fatLoss')}
              />
              <CardOption
                title="增肌"
                subtitle="增加肌肉量，打造健美身材"
                icon={<span>💪</span>}
                selected={goal === 'muscle'}
                onClick={() => setGoal('muscle')}
              />
              <CardOption
                title="塑形"
                subtitle="紧致线条，塑造完美曲线"
                icon={<span>✨</span>}
                selected={goal === 'shape'}
                onClick={() => setGoal('shape')}
              />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="pt-4">
            <Button
              onClick={() => router.push('/quiz/step2')}
              disabled={!canProceed}
            >
              下一步
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
