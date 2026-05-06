'use client';

import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useQuizStore } from '../../../store/useQuizStore';
import InputField from '../../../components/InputField';
import Button from '../../../components/Button';

export default function Step2Page() {
  const router = useRouter();
  const { 
    age, height, weight, targetWeight, unit, 
    setAge, setHeight, setWeight, setTargetWeight, setUnit, setCurrentStep 
  } = useQuizStore();

  const [ageStr, setAgeStr] = useState(age?.toString() || '');
  const [heightStr, setHeightStr] = useState(height?.toString() || '');
  const [weightStr, setWeightStr] = useState(weight?.toString() || '');
  const [targetWeightStr, setTargetWeightStr] = useState(targetWeight?.toString() || '');

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setCurrentStep(2);
  }, [setCurrentStep]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    const ageNum = parseInt(ageStr);
    if (!ageStr || isNaN(ageNum) || ageNum < 18 || ageNum > 65) {
      newErrors.age = '年龄必须在 18-65 之间';
    }

    const heightNum = parseFloat(heightStr);
    if (!heightStr || isNaN(heightNum) || heightNum <= 0) {
      newErrors.height = unit === 'metric' ? '请输入有效的身高 (cm)' : '请输入有效的身高 (in)';
    }

    const weightNum = parseFloat(weightStr);
    if (!weightStr || isNaN(weightNum) || weightNum <= 0) {
      newErrors.weight = unit === 'metric' ? '请输入有效的体重 (kg)' : '请输入有效的体重 (lbs)';
    }

    const targetWeightNum = parseFloat(targetWeightStr);
    if (!targetWeightStr || isNaN(targetWeightNum) || targetWeightNum <= 0) {
      newErrors.targetWeight = unit === 'metric' ? '请输入有效的目标体重 (kg)' : '请输入有效的目标体重 (lbs)';
    } else if (weightNum === targetWeightNum) {
      newErrors.targetWeight = '目标体重不能与当前体重相同';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (!validate()) return;

    setAge(parseInt(ageStr));
    setHeight(parseFloat(heightStr));
    setWeight(parseFloat(weightStr));
    setTargetWeight(parseFloat(targetWeightStr));
    router.push('/quiz/step3');
  };

  const handleUnitChange = (newUnit: 'metric' | 'imperial') => {
    setUnit(newUnit);
    setHeightStr('');
    setWeightStr('');
    setTargetWeightStr('');
    setErrors({});
  };

  const canProceed = ageStr && heightStr && weightStr && targetWeightStr && Object.keys(errors).length === 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-8">
      <div className="max-w-md mx-auto">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-2xl font-bold text-gray-900">Step 2/3 · 身体数据</h1>
          <p className="text-gray-500 mt-1">提供您的身体基本信息</p>
        </motion.div>

        <motion.div
          className="space-y-6"
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="flex rounded-xl overflow-hidden border-2 border-gray-200 bg-white"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <button
              className={`flex-1 py-3 font-medium transition-colors ${
                unit === 'metric' ? 'bg-[#165DFF] text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
              onClick={() => handleUnitChange('metric')}
            >
              公制 (cm/kg)
            </button>
            <button
              className={`flex-1 py-3 font-medium transition-colors ${
                unit === 'imperial' ? 'bg-[#165DFF] text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
              onClick={() => handleUnitChange('imperial')}
            >
              英制 (in/lbs)
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            <InputField
              label="年龄"
              value={ageStr}
              onChange={setAgeStr}
              placeholder="18-65"
              unit="岁"
              type="number"
              error={errors.age}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <InputField
              label="身高"
              value={heightStr}
              onChange={setHeightStr}
              placeholder={unit === 'metric' ? '170' : '67'}
              unit={unit === 'metric' ? 'cm' : 'in'}
              type="number"
              error={errors.height}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            <InputField
              label="当前体重"
              value={weightStr}
              onChange={setWeightStr}
              placeholder={unit === 'metric' ? '70' : '154'}
              unit={unit === 'metric' ? 'kg' : 'lbs'}
              type="number"
              error={errors.weight}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <InputField
              label="目标体重"
              value={targetWeightStr}
              onChange={setTargetWeightStr}
              placeholder={unit === 'metric' ? '65' : '143'}
              unit={unit === 'metric' ? 'kg' : 'lbs'}
              type="number"
              error={errors.targetWeight}
            />
          </motion.div>

          <motion.div
            className="pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
          >
            <Button onClick={handleNext} disabled={!canProceed}>
              下一步
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
