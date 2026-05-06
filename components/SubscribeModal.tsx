'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import Button from './Button';

interface SubscribeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: (plan: 'weekly' | 'monthly') => void;
  onConfirm: (plan: 'weekly' | 'monthly') => void;
  selectedPlan: 'weekly' | 'monthly' | null;
}

export default function SubscribeModal({ isOpen, onClose, onSelectPlan, onConfirm, selectedPlan }: SubscribeModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={24} />
            </button>

            <motion.h2
              className="text-2xl font-bold text-gray-800 text-center mb-2"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              限时优惠 · 专属方案
            </motion.h2>
            <p className="text-gray-500 text-center mb-6">解锁完整健康计划</p>

            <div className="space-y-3 mb-6">
              <motion.div
                className={`
                  p-4 rounded-xl border-2 cursor-pointer transition-all
                  ${selectedPlan === 'weekly'
                    ? 'border-[#165DFF] bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
                onClick={() => onSelectPlan('weekly')}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-gray-800">周付方案</div>
                    <div className="text-sm text-gray-500">灵活订阅</div>
                  </div>
                  <div className="text-xl font-bold text-[#165DFF]">$9.9<span className="text-sm font-normal">/周</span></div>
                </div>
              </motion.div>

              <motion.div
                className={`
                  p-4 rounded-xl border-2 cursor-pointer transition-all relative
                  ${selectedPlan === 'monthly'
                    ? 'border-[#165DFF] bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                  }
                `}
                onClick={() => onSelectPlan('monthly')}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="absolute -top-2.5 left-4 px-2 py-0.5 bg-[#FF7D00] text-white text-xs font-medium rounded-full">
                  推荐
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-gray-800">月付方案</div>
                    <div className="text-sm text-gray-500">最划算的选择</div>
                  </div>
                  <div className="text-xl font-bold text-[#165DFF]">$19.9<span className="text-sm font-normal">/月</span></div>
                </div>
              </motion.div>
            </div>

            <Button
              onClick={() => selectedPlan && onConfirm(selectedPlan)}
              disabled={!selectedPlan}
            >
              立即解锁
            </Button>

            <p className="text-center text-xs text-gray-400 mt-4">
              随时取消 · 7天无理由退款
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
