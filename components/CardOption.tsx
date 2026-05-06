'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface CardOptionProps {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  selected: boolean;
  onClick: () => void;
}

export default function CardOption({
  title,
  subtitle,
  icon,
  selected,
  onClick,
}: CardOptionProps) {
  return (
    <motion.div
      className={`
        relative p-4 rounded-2xl cursor-pointer transition-all duration-200 border-2
        ${selected 
          ? 'border-[#165DFF] bg-blue-50 shadow-md' 
          : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
        }
      `}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-center gap-3">
        {icon && (
          <div className={`text-2xl ${selected ? 'text-[#165DFF]' : 'text-gray-500'}`}>
            {icon}
          </div>
        )}
        <div className="flex-1">
          <div className={`font-semibold ${selected ? 'text-[#165DFF]' : 'text-gray-800'}`}>
            {title}
          </div>
          {subtitle && (
            <div className="text-sm text-gray-500 mt-0.5">{subtitle}</div>
          )}
        </div>
      </div>
      {selected && (
        <motion.div
          className="absolute top-3 right-3 w-5 h-5 bg-[#165DFF] rounded-full flex items-center justify-center"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </motion.div>
      )}
    </motion.div>
  );
}
