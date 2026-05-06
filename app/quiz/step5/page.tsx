'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useQuizStore } from '../../../store/useQuizStore';
import ResultChart from '../../../components/ResultChart';
import SubscribeModal from '../../../components/SubscribeModal';
import Button from '../../../components/Button';
import { Calendar, Scale, Target, TrendingUp } from 'lucide-react';

export default function Step5Page() {
  const router = useRouter();
  const { 
    weight, height, targetWeight, unit, currentStep,
    setCurrentStep, resetStore 
  } = useQuizStore();

  const [showModal, setShowModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<'weekly' | 'monthly' | null>(null);

  useEffect(() => {
    if (currentStep !== 5) {
      setCurrentStep(5);
    }
  }, [currentStep, setCurrentStep]);

  const weightInKg = unit === 'imperial' ? weight! * 0.453592 : weight!;
  const heightInM = unit === 'imperial' ? height! * 2.54 / 100 : height! / 100;
  const targetWeightInKg = unit === 'imperial' ? targetWeight! * 0.453592 : targetWeight!;

  const bmi = weightInKg / (heightInM * heightInM);

  const getBmiCategory = (bmiValue: number): { text: string; color: string } => {
    if (bmiValue < 18.5) return { text: '偏瘦', color: 'text-[#FF7D00]' };
    if (bmiValue < 24) return { text: '正常', color: 'text-[#00B42A]' };
    if (bmiValue < 28) return { text: '超重', color: 'text-[#FF7D00]' };
    return { text: '肥胖', color: 'text-[#F53F3F]' };
  };

  const bmiCategory = getBmiCategory(bmi);
  const weeksToGoal = Math.ceil((weightInKg - targetWeightInKg) / 0.5);
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + weeksToGoal * 7);
  const targetDateStr = targetDate.toISOString().split('T')[0];

  const handleUnlock = (plan: 'weekly' | 'monthly') => {
    alert(`您选择了 ${plan === 'weekly' ? '周付 $9.9' : '月付 $19.9'} 方案`);
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-8">
      <div className="max-w-lg mx-auto">
        <motion.div
          className="mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">您的专属健康报告</h1>
          <p className="text-gray-500">基于您的身体数据生成</p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 gap-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp size={18} className="text-[#165DFF]" />
              <span className="text-sm text-gray-500">当前 BMI</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{bmi.toFixed(1)}</p>
            <p className={`text-sm font-medium ${bmiCategory.color}`}>{bmiCategory.text}</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Scale size={18} className="text-[#165DFF]" />
              <span className="text-sm text-gray-500">当前体重</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {weight}{unit === 'metric' ? 'kg' : 'lbs'}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Target size={18} className="text-[#165DFF]" />
              <span className="text-sm text-gray-500">目标体重</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">
              {targetWeight}{unit === 'metric' ? 'kg' : 'lbs'}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Calendar size={18} className="text-[#165DFF]" />
              <span className="text-sm text-gray-500">预计达标日</span>
            </div>
            <p className="text-xl font-bold text-gray-900">{targetDateStr}</p>
            <p className="text-sm text-gray-500">约 {weeksToGoal} 周</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ResultChart
            currentWeight={weight!}
            targetWeight={targetWeight!}
            unit={unit === 'metric' ? 'kg' : 'lbs'}
          />
        </motion.div>

        <motion.div
          className="mt-6 space-y-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Button onClick={() => setShowModal(true)}>
            查看专属计划
          </Button>

          <button
            className="w-full py-3 text-gray-500 hover:text-gray-700 transition-colors text-sm"
            onClick={() => {
              resetStore();
              router.push('/');
            }}
          >
            重新测评
          </button>
        </motion.div>

        <SubscribeModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onSelectPlan={setSelectedPlan}
          onConfirm={handleUnlock}
          selectedPlan={selectedPlan}
        />
      </div>
    </div>
  );
}
