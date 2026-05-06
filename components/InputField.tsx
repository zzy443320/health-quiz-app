'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  unit?: string;
  error?: string;
  type?: 'text' | 'number';
  min?: number;
  max?: number;
}

export default function InputField({
  label,
  value,
  onChange,
  placeholder,
  unit,
  error,
  type = 'text',
  min,
  max,
}: InputFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          min={min}
          max={max}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`
            w-full py-3 px-4 pr-12 rounded-xl border-2 transition-all duration-200
            text-gray-800 placeholder-gray-400 bg-white
            ${error
              ? 'border-[#F53F3F] focus:border-[#F53F3F]'
              : isFocused
                ? 'border-[#165DFF] focus:border-[#165DFF]'
                : 'border-gray-200 focus:border-[#165DFF]'
            }
            focus:outline-none focus:ring-2 focus:ring-blue-100
          `}
        />
        {unit && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
            {unit}
          </span>
        )}
      </div>
      {error && (
        <motion.p
          className="text-sm text-[#F53F3F] mt-1.5"
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
