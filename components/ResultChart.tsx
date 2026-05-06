'use client';

import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ResultChartProps {
  currentWeight: number;
  targetWeight: number;
  unit: string;
}

export default function ResultChart({ currentWeight, targetWeight, unit }: ResultChartProps) {
  const weeks = Array.from({ length: 9 }, (_, i) => i);
  const weightDiff = currentWeight - targetWeight;
  const weeklyLoss = weightDiff / 8;

  const data = weeks.map((week) => ({
    week: `第${week}周`,
    weight: Math.max(targetWeight, currentWeight - weeklyLoss * week),
  }));

  return (
    <motion.div
      className="w-full bg-white rounded-2xl p-4 shadow-sm border border-gray-100"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <h3 className="text-lg font-semibold text-gray-800 mb-4">体重趋势预测</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis 
              dataKey="week" 
              tick={{ fontSize: 12, fill: '#6b7280' }}
              axisLine={{ stroke: '#e5e7eb' }}
            />
            <YAxis 
              domain={[targetWeight - 5, currentWeight + 5]}
              tick={{ fontSize: 12, fill: '#6b7280' }}
              axisLine={{ stroke: '#e5e7eb' }}
              tickFormatter={(value) => `${value}${unit}`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '12px',
              }}
              formatter={(value) => [`${typeof value === 'number' ? value.toFixed(1) : value}${unit}`, '体重']}
            />
            <Line
              type="monotone"
              dataKey="weight"
              stroke="#165DFF"
              strokeWidth={3}
              dot={{ fill: '#165DFF', strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: '#165DFF' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
