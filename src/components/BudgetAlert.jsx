import React from 'react';

export default function BudgetAlert({ systemicAlertsList }) {
  if (!systemicAlertsList || systemicAlertsList.length === 0) return null;

  return (
    <div className="space-y-2 my-4">
      {systemicAlertsList.map((alert, index) => (
        <div 
          key={index} 
          className={`p-4 rounded-xl border flex items-center justify-between ${
            alert.severityStatus === 'CRITICAL_BREACH' 
              ? 'bg-red-50 border-red-200 text-red-800' 
              : 'bg-amber-50 border-amber-200 text-amber-800'
          }`}
        >
          <div className="flex items-center space-x-3">
            <span className="text-xl">{alert.severityStatus === 'CRITICAL_BREACH' ? '🚨' : '⚠️'}</span>
            <div>
              <p className="font-semibold text-sm">
                {alert.severityStatus === 'CRITICAL_BREACH' ? 'Critical Budget Breach!' : 'Budget Threshold Alert'}
              </p>
              <p className="text-xs opacity-90">
                Your monthly target for <span className="font-bold underline">{alert.categoryName}</span> is consumed by {((alert.consumedVolume / alert.limitVolume) * 100).toFixed(0)}%.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold tracking-wider px-2.5 py-1 rounded-full bg-white bg-opacity-60 shadow-sm border border-black border-opacity-5">
            {alert.consumedVolume} / {alert.limitVolume} Base
          </span>
        </div>
      ))}
    </div>
  );
}