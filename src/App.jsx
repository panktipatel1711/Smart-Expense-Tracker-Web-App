import React, { useState } from 'react';

export default function App() {
  // Production simulation state mapping engine
  const [metricStats, setMetricStats] = useState({ totalIncome: 50000, totalExpenses: 37575, liquidBalance: 12425 });
  const [activeAlertsList, setActiveAlertsList] = useState([
    { categoryName: 'Transport', limitVolume: 40000, consumedVolume: 37575 }
  ]);
  const [ledgerRows, setLedgerRows] = useState([
    { _id: '1', date: "31/05/2026", description: 'Uber ride to office code submit', categoryIcon: '🚗', categoryName: 'Transport', type: 'EXPENSE', amountBase: 37575 }
  ]);
  
  const [formFields, setFormFields] = useState({ amount: '', type: 'EXPENSE', description: '', categoryId: '1' });
  
  const systemCategories = [
    { _id: '1', name: 'Transport', icon: '🚗' },
    { _id: '2', name: 'Food', icon: '🍔' },
    { _id: '3', name: 'Housing', icon: '🏠' },
    { _id: '4', name: 'Shopping', icon: '🛍️' }
  ];

  const executeAddTransactionAction = (e) => {
    e.preventDefault();
    if (!formFields.amount) return;

    const amt = parseFloat(formFields.amount);
    const isExpense = formFields.type === 'EXPENSE';
    const selectedCat = systemCategories.find(c => c._id === formFields.categoryId) || systemCategories[0];

    let finalCategory = selectedCat;
    const normText = formFields.description.toLowerCase();
    if (normText.includes('uber') || normText.includes('ola') || normText.includes('auto')) {
      finalCategory = systemCategories.find(c => c.name === 'Transport');
    } else if (normText.includes('zomato') || normText.includes('swiggy') || normText.includes('pizza') || normText.includes('food')) {
      finalCategory = systemCategories.find(c => c.name === 'Food');
    } else if (normText.includes('amazon') || normText.includes('flipkart') || normText.includes('myntra')) {
      finalCategory = systemCategories.find(c => c.name === 'Shopping');
    }

    const newRow = {
      _id: Date.now().toString(),
      date: new Date().toLocaleDateString('en-GB'),
      description: formFields.description || 'Manual System Entry',
      categoryIcon: finalCategory.icon,
      categoryName: finalCategory.name,
      type: formFields.type,
      amountBase: amt
    };

    setLedgerRows([newRow, ...ledgerRows]);

    let newIncome = metricStats.totalIncome;
    let newExpense = metricStats.totalExpenses;
    if (isExpense) {
      newExpense += amt;
    } else {
      newIncome += amt;
    }

    setMetricStats({
      totalIncome: newIncome,
      totalExpenses: newExpense,
      liquidBalance: newIncome - newExpense
    });

    // Check budget rule thresholds dynamically (e.g. Transport budget cap 40000)
    if (finalCategory.name === 'Transport' && isExpense) {
      const currentTransportTotal = 37575 + amt;
      if (currentTransportTotal >= 32000) {
        setActiveAlertsList([{ categoryName: 'Transport', limitVolume: 40000, consumedVolume: currentTransportTotal }]);
      }
    }

    setFormFields({ amount: '', type: 'EXPENSE', description: '', categoryId: '1' });
  };

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', color: '#1e293b', margin: 0, paddingBottom: '60px' }}>
      
      {/* Premium Sticky Navigation Navbar Header Bar */}
      <nav style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '16px 24px', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ backgroundColor: '#4f46e5', color: '#ffffff', width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '18px', boxShadow: '0 4px 6px -1px rgba(79, 70, 229, 0.2)' }}>₹</span>
            <span style={{ fontSize: '20px', fontWeight: 800, trackingTight: '-0.025em', color: '#0f172a' }}>SmartSpend <span style={{ fontSize: '11px', fontWeight: 500, color: '#4f46e5', backgroundColor: '#e0e7ff', padding: '2px 8px', borderRadius: '6px', marginLeft: '4px' }}>Simulation Live</span></span>
          </div>
        </div>
      </nav>

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 24px' }}>
        
        {/* Dynamic Budget Overrun Warn Indicators */}
        {activeAlertsList.map((alert, idx) => (
          <div key={idx} style={{ backgroundColor: '#fffbeb', border: '1px solid #fef3c7', borderRadius: '16px', padding: '16px 20px', marginBottom: '24px', display: 'flex', justifyContent: 'between', alignItems: 'center', boxShadow: '0 1px 3px 0 rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '22px' }}>⚠️</span>
              <div>
                <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#92400e' }}>Active Financial Budget Warning Threshold</h4>
                <p style={{ margin: '2px 0 0 0', fontSize: '13px', color: '#b45309' }}>Your current aggregate spending on <strong style={{ textDecoration: 'underline' }}>{alert.categoryName}</strong> has breached 80% of its allocation boundary metrics.</p>
              </div>
            </div>
            <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '12px', backgroundColor: '#fef3c7', border: '1px solid #fde68a', padding: '6px 12px', borderRadius: '8px', color: '#78350f' }}>{alert.consumedVolume} / {alert.limitVolume} Base INR</span>
          </div>
        ))}

        {/* Financial KPI Dashboard Cards Cluster Grid Grid Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '32px' }}>
          <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px 0 rgba(0,0,0,0.05)' }}>
            <p style={{ textTransform: 'uppercase', fontSize: '11px', fontWeight: 700, color: '#94a3b8', margin: 0, trackingLetter: '0.05em' }}>Inflow Volumetrics (Total Income)</p>
            <p style={{ fontSize: '30px', fontWeight: 900, color: '#10b981', margin: '12px 0 0 0', fontFamily: 'monospace' }}>₹{metricStats.totalIncome.toFixed(2)}</p>
          </div>
          <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px 0 rgba(0,0,0,0.05)' }}>
            <p style={{ textTransform: 'uppercase', fontSize: '11px', fontWeight: 700, color: '#94a3b8', margin: 0, trackingLetter: '0.05em' }}>Outflow Volumetrics (Total Expenses)</p>
            <p style={{ fontSize: '30px', fontWeight: 900, color: '#ef4444', margin: '12px 0 0 0', fontFamily: 'monospace' }}>₹{metricStats.totalExpenses.toFixed(2)}</p>
          </div>
          <div style={{ backgroundColor: '#ffffff', padding: '24px', borderRadius: '20px', border: '1px solid #6366f1', boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.1)', backgroundImage: 'linear-gradient(to bottom right, #ffffff, #e0e7ff)' }}>
            <p style={{ textTransform: 'uppercase', fontSize: '11px', fontWeight: 700, color: '#4f46e5', margin: 0, trackingLetter: '0.05em' }}>Liquid Net Capital Reserves</p>
            <p style={{ fontSize: '30px', fontWeight: 900, color: '#4f46e5', margin: '12px 0 0 0', fontFamily: 'monospace' }}>₹{metricStats.liquidBalance.toFixed(2)}</p>
          </div>
        </div>

        {/* Center Dynamic Control Forms Splitting Matrix Panel Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px', alignItems: 'start' }}>
          
          {/* Data Processing Capture Management Module */}
          <div style={{ backgroundColor: '#ffffff', padding: '28px', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 800, margin: '0 0 4px 0', color: '#0f172a' }}>Log Transaction</h3>
            <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 24px 0' }}>Supports predictive contextual automated rules mapping</p>
            
            <form onSubmit={executeAddTransactionAction} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: '6px' }}>Numeric Net Amount Volume</label>
                <div style={{ position: 'relative' }}>
                  <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '14px', fontWeight: 600, color: '#94a3b8' }}>₹</span>
                  <input required type="number" step="any" placeholder="0.00" value={formFields.amount} onChange={e => setFormFields({...formFields, amount: e.target.value})} style={{ width: '100%', boxSizing: 'border-box', padding: '12px 12px 12px 28px', border: '1px solid #cbd5e1', borderRadius: '12px', fontSize: '14px', outline: 'none', transition: 'all 0.2s' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: '6px' }}>Transaction Context Class</label>
                <select value={formFields.type} onChange={e => setFormFields({...formFields, type: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid #cbd5e1', borderRadius: '12px', fontSize: '14px', backgroundColor: '#ffffff', outline: 'none' }}>
                  <option value="EXPENSE">Debit Outflow (Expense)</option>
                  <option value="INCOME">Credit Inflow (Income)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: '6px' }}>Manual Fallback Category Selection</label>
                <select value={formFields.categoryId} onChange={e => setFormFields({...formFields, categoryId: e.target.value})} style={{ width: '100%', padding: '12px', border: '1px solid #cbd5e1', borderRadius: '12px', fontSize: '14px', backgroundColor: '#ffffff', outline: 'none' }}>
                  {systemCategories.map(c => <option key={c._id} value={c._id}>{c.icon} {c.name}</option>)}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: '#64748b', marginBottom: '6px' }}>Textual Context Memo (Auto-Categorizes on keyword check)</label>
                <input type="text" placeholder="e.g., Uber ride, pizza party, amazon stuff" value={formFields.description} onChange={e => setFormFields({...formFields, description: e.target.value})} style={{ width: '100%', boxSizing: 'border-box', padding: '12px', border: '1px solid #cbd5e1', borderRadius: '12px', fontSize: '14px', outline: 'none' }} />
              </div>

              <button type="submit" style={{ backgroundColor: '#4f46e5', color: '#ffffff', padding: '14px', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 10px rgba(79, 70, 229, 0.3)', transition: 'background-color 0.2s' }}>Commit Record Node</button>
            </form>
          </div>

          {/* Core Analytics Dynamic Data Logs Ledger View Dashboard Component */}
          <div style={{ backgroundColor: '#ffffff', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)', overflow: 'hidden' }}>
            <div style={{ padding: '24px', borderBottom: '1px solid #e2e8f0', backgroundColor: '#fafafa' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0, color: '#0f172a' }}>Active Corporate Ledger Stream</h3>
              <p style={{ fontSize: '12px', color: '#64748b', margin: '4px 0 0 0' }}>Chronological sequence execution row matching matrices</p>
            </div>
            
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b', fontWeight: 700, fontSize: '11px', textTransform: 'uppercase' }}>
                    <th style={{ padding: '16px' }}>Timestamp</th>
                    <th style={{ padding: '16px' }}>Contextual Memo Summary</th>
                    <th style={{ padding: '16px' }}>Classification</th>
                    <th style={{ padding: '16px', textAlign: 'right' }}>Financial Value Volumetrics</th>
                  </tr>
                </thead>
                <tbody>
                  {ledgerRows.map((row, index) => (
                    <tr key={row._id} style={{ borderBottom: index === ledgerRows.length - 1 ? 'none' : '1px solid #f1f5f9', backgroundColor: '#ffffff' }}>
                      <td style={{ padding: '16px', color: '#94a3b8', fontSize: '12px', fontFamily: 'monospace' }}>{row.date}</td>
                      <td style={{ padding: '16px', fontWeight: 600, color: '#334155' }}>{row.description}</td>
                      <td style={{ padding: '16px' }}>
                        <span style={{ backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0', padding: '4px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          {row.categoryIcon} {row.categoryName}
                        </span>
                      </td>
                      <td style={{ padding: '16px', textAlign: 'right', fontWeight: 700, fontFamily: 'monospace', fontSize: '15px', color: row.type === 'INCOME' ? '#10b981' : '#0f172a' }}>
                        {row.type === 'INCOME' ? '+' : '-'} ₹{row.amountBase.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}