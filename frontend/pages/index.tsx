import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

interface DashboardStats {
  net_profit: number;
  total_income: number;
  total_expense: number;
}

export default function Home() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch data from Go backend
    fetch('http://localhost:8080/api/v1/dashboard/stats')
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch stats:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <Head>
        <title>SoloAccount - Freelancer Dashboard</title>
      </Head>

      <header className="bg-white p-4 shadow-sm flex justify-between items-center">
        <h1 className="text-xl font-bold text-slate-800">SoloAccount</h1>
        <div className="w-8 h-8 bg-indigo-100 rounded-full"></div>
      </header>

      <main className="p-4 space-y-4 max-w-4xl mx-auto">
        {loading ? (
          <div className="text-center py-10 text-slate-500">Loading data...</div>
        ) : stats ? (
          <>
            {/* Main Stats Card */}
            <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-lg">
              <p className="text-indigo-100 text-sm">本月净利润 (Net Profit)</p>
              <h2 className="text-4xl font-bold mt-1">¥ {stats.net_profit.toLocaleString()}</h2>
              <div className="mt-4 flex gap-4">
                <div>
                  <p className="text-indigo-200 text-xs">总收入</p>
                  <p className="font-semibold">¥ {stats.total_income.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-indigo-200 text-xs">总支出</p>
                  <p className="font-semibold">¥ {stats.total_expense.toLocaleString()}</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-4">
              <Link href="/add">
                <a className="bg-white p-4 rounded-xl shadow-sm text-center active:bg-slate-50 transition-colors hover:bg-slate-50 block">
                  <span className="block text-2xl mb-1">📝</span>
                  <span className="text-sm font-medium text-slate-700">记一笔</span>
                </a>
              </Link>
              <Link href="/reports">
                <a className="bg-white p-4 rounded-xl shadow-sm text-center active:bg-slate-50 transition-colors hover:bg-slate-50 block">
                  <span className="block text-2xl mb-1">📊</span>
                  <span className="text-sm font-medium text-slate-700">报表</span>
                </a>
              </Link>
            </div>
          </>
        ) : (
          <div className="bg-red-50 p-4 rounded-lg text-red-600">
            Error loading data. Please make sure the backend is running.
          </div>
        )}
      </main>
    </div>
  );
}
