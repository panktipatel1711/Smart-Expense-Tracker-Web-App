import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import BudgetAlert from '../components/BudgetAlert';
import FinancialChart from '../components/FinancialChart';

export default function Dashboard() {
  const { authToken, processIdentityLogout } = useContext(AuthContext);
  const [metricStats, setMetricStats] = useState({ totalIncome: 0, totalExpenses: 0, liquidBalance: 0 });
  const [chartData, setChartData] = useState([]);
  const [activeAlertsList, setActiveAlertsList] = useState([]);
  const [ledgerRows, setLedgerRows] = useState([]);
  
  // Clean, consolidated transaction form state
  const [formFields, setFormFields] = useState({ amount: '', currency: 'INR', type: 'EXPENSE', description: '', categoryId: '' });
  const [systemCategories, setSystemCategories] = useState([]);

  const syncApplicationDataState = async () => {
    try {
      const headers = { 'Authorization': `Bearer ${authToken}`, 'Content-Type': 'application/json' };
      
      const summaryPayload = await fetch('http://localhost:5000/api/reports/summary', { headers });
      const summaryData = await summaryPayload.json();
      
      if (summaryPayload.ok) {
        setMetricStats(summaryData.summaryStats);
        setChartData(summaryData.chartDistribution);
        setActiveAlertsList(summaryData.activeAlerts);
      }

      const transactionsPayload = await fetch('http://localhost:5000/api/transactions?page=1&size=10', { headers });
      const transactionsData = await transactionsPayload.json();
      if (transactionsPayload.ok) setLedgerRows(transactionsData.items);

    } catch (err) {
      console.error('System synchronization loop failure:', err);
    }
  };

  const executeAddTransactionAction = async (e) => {
    e.preventDefault();
    try {
      const configurationOptions = {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${authToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formFields, amount: parseFloat(formFields.amount) })
      };
      const networkSubmissionStream = await fetch('http://localhost:5000/api/transactions', configurationOptions);
      if (networkSubmissionStream.ok) {
        setFormFields({ amount: '', currency: 'INR', type: 'EXPENSE', description: '', categoryId: systemCategories[0]?._id || '' });
        syncApplicationDataState();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const executePurgeTransaction = async (targetRowId) => {
    try {
      const networkPurgeStream = await fetch(`http://localhost:5000/api/transactions/${targetRowId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${authToken}` }
      });
      if (networkPurgeStream.ok) syncApplicationDataState();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (authToken) {
      syncApplicationDataState();
      // Populate category identifiers lookup array
      setSystemCategories([
        { _id: '60c72b2f9b1d8b2bad123456', name: 'Food', icon: '🍔' },
        { _id: '60c72b2f9b1d8b2bad123457', name: 'Transport', icon: '🚗' },
        { _id: '60c72b2f9b1d8b2bad123458', name: 'Housing', icon: '🏠' },
        { _id: '60c72b2f9b1d8b2bad123459', name: 'Shopping', icon: '🛍️' }
      ]);
    }
  }, [authToken]);

  return (
    <div className="min-h-screen bg-gray-50/50 pb-12 font-sans selection:bg-indigo-100">
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-40 backdrop-blur-md bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <span className="text-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white w-9 h-9 rounded-xl flex items-center justify-center font-bold shadow-sm shadow-indigo-200">₹</span>
            <span className="font-extrabold text-gray-900 tracking-tight text-lg">SmartSpend<span className="text-indigo-600 font-medium text-xs tracking-normal ml-0.5 px-1.5 py-0.5 rounded-md bg-indigo-50 border border-indigo-100">PWA</span></span>
          </div>
          <button onClick={processIdentityLogout} className="text-xs font-semibold text-gray-500 hover:text-red-600 px-3.5 py-2 rounded-xl hover:bg-red-50/60 border border-transparent hover:border-red-100 transition-all duration-200">Disconnect Base</button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <BudgetAlert systemicAlertsList={activeAlertsList} />

        {/* Financial KPI Grid View */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-24 h-24 bg-emerald-50 rounded-bl-full opacity-40 transition-transform duration-300 group-hover:scale-110" />
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Inflow Volumetrics</p>
            <p className="text-2xl font-black text-gray-900 mt-2">₹{metricStats.totalIncome.toFixed(2)}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-24 h-24 bg-red-50 rounded-bl-full opacity-40 transition-transform duration-300 group-hover:scale-110" />
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Outflow Metrics</p>
            <p className="text-2xl font-black text-gray-900 mt-2">₹{metricStats.totalExpenses.toFixed(2)}</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-50 rounded-bl-full opacity-40 transition-transform duration-300 group-hover:scale-110" />
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Liquid Net Reserve</p>
            <p className={`text-2xl font-black mt-2 ${metricStats.liquidBalance >= 0 ? 'text-indigo-600' : 'text-red-600'}`}>₹{metricStats.liquidBalance.toFixed(2)}</p>
          </div>
        </div>

        {/* Input Management & Graphical Chart Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="text-base font-bold text-gray-800 tracking-tight">Log Transaction</h3>
            <p className="text-xs text-gray-400 mt-0.5 mb-5">Supports automated keyword matching tags</p>
            
            <form onSubmit={executeAddTransactionAction} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Value</label>
                <div className="relative rounded-xl shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <span className="text-gray-400 font-medium text-sm">₹</span>
                  </div>
                  <input required type="number" step="any" placeholder="0.00" value={formFields.amount} onChange={e => setFormFields({...formFields, amount: e.target.value})} className="block w-full pl-8 pr-20 py-2.5 sm:text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-200 outline-none placeholder:text-gray-300" />
                  <div className="absolute inset-y-0 right-0 flex items-center">
                    <select value={formFields.currency} onChange={e => setFormFields({...formFields, currency: e.target.value})} className="h-full py-0 pl-2 pr-7 border-transparent bg-transparent text-gray-500 sm:text-sm rounded-r-xl focus:ring-0 focus:border-transparent font-medium outline-none">
                      <option>INR</option>
                      <option>USD</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Context Directive</label>
                <select value={formFields.type} onChange={e => setFormFields({...formFields, type: e.target.value})} className="block w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-200 bg-white outline-none text-gray-700">
                  <option value="EXPENSE">Debit Outflow (Expense)</option>
                  <option value="INCOME">Credit Inflow (Income)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Taxonomy Category Identification</label>
                <select value={formFields.categoryId} onChange={e => setFormFields({...formFields, categoryId: e.target.value})} className="block w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-200 bg-white outline-none text-gray-700">
                  <option value="">Select Target Category Allocation</option>
                  {systemCategories.map(cat => <option key={cat._id} value={cat._id}>{cat.icon} {cat.name}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5">Description Memo</label>
                <input type="text" placeholder="e.g., Uber home ride office" value={formFields.description} onChange={e => setFormFields({...formFields, description: e.target.value})} className="block w-full px-3.5 py-2.5 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all duration-200 outline-none placeholder:text-gray-300" />
              </div>

              <button type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-indigo-700 text-white py-2.5 px-4 rounded-xl text-sm font-bold shadow-sm hover:from-indigo-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-150 transform active:scale-[0.98] mt-2">Commit Record Node</button>
            </form>
          </div>

          <div className="lg:col-span-2">
            <FinancialChart graphDataPayload={chartData} />
          </div>
        </div>

        {/* Analytical Data Rows Ledger */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm mt-6 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-gray-800 tracking-tight">Active Accounting Ledger</h3>
              <p className="text-xs text-gray-400 mt-0.5">Chronological execution sequence mapping</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <table className="min-w-full divide-y divide-gray-100">
                  <thead className="bg-gray-50/70 text-xs font-bold uppercase tracking-wider text-gray-400">
                    <tr>
                      <th className="px-6 py-3.5 text-left">Execution Chronology</th>
                      <th className="px-6 py-3.5 text-left">Context Summary Meta</th>
                      <th className="px-6 py-3.5 text-left">Classification Class</th>
                      <th className="px-6 py-3.5 text-right">Incurred Volume</th>
                      <th className="px-6 py-3.5 text-center">Operational Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 bg-white text-sm">
                    {ledgerRows.map((row) => (
                      <tr key={row._id} className="hover:bg-gray-50/40 transition-colors duration-150">
                        <td className="px-6 py-4 whitespace-nowrap text-xs font-mono text-gray-400">{new Date(row.date).toLocaleDateString()}</td>
                        <td className="px-6 py-4 font-medium text-gray-700">{row.description || 'System Allocation Inflow'}</td>
                        <td className="px-6 py-4 whitespace-nowrap"><span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-gray-50 border border-gray-100 text-gray-600">{row.categoryId?.icon} <span className="ml-1">{row.categoryId?.name}</span></span></td>
                        <td className={`px-6 py-4 text-right whitespace-nowrap font-bold font-mono ${row.type === 'INCOME' ? 'text-emerald-600' : 'text-gray-900'}`}>{row.type === 'INCOME' ? '+' : '-'} ₹{row.amountBase.toFixed(2)}</td>
                        <td className="px-6 py-4 text-center whitespace-nowrap"><button onClick={() => executePurgeTransaction(row._id)} className="text-xs text-gray-400 hover:text-red-600 px-2.5 py-1.5 rounded-lg hover:bg-red-50 transition-all duration-150">Purge</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </thead>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}