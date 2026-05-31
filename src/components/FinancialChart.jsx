import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const VISUAL_THEME_PALETTE = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

export default function FinancialChart({ graphDataPayload }) {
  const isPayloadEmpty = !graphDataPayload || graphDataPayload.length === 0;

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm h-full flex flex-col justify-between">
      <div>
        <h3 className="text-base font-bold text-gray-800 tracking-tight">Category Ingestion Matrix</h3>
        <p className="text-xs text-gray-400 mt-0.5">Month-to-date proportional allocations</p>
      </div>
      
      <div className="h-64 flex items-center justify-center relative my-4">
        {isPayloadEmpty ? (
          <div className="text-center">
            <span className="text-3xl filter grayscale opacity-40">📊</span>
            <p className="text-xs text-gray-400 mt-2 font-medium">No expense records logged this month</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={graphDataPayload}
                innerRadius={65}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
              >
                {graphDataPayload.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={VISUAL_THEME_PALETTE[index % VISUAL_THEME_PALETTE.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}
                formatter={(value) => [`₹${value.toFixed(2)}`, 'Spent']}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '11px', fontWeight: 500 }} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}