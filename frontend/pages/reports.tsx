import { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';

interface Transaction {
  id: string;
  amount: number;
  type: string;
  category: string;
  date: string;
}

export default function Reports() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8080/api/v1/transactions')
      .then((res) => res.json())
      .then((data) => {
        // Sort by date desc
        const sorted = (data.data || []).sort((a: Transaction, b: Transaction) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        setTransactions(sorted);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch transactions:', err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen font-sans">
      <Head>
        <title>Reports - SoloAccount</title>
      </Head>

      <header className="bg-white p-4 shadow-sm flex items-center gap-4 sticky top-0 z-10">
        <Link href="/">
          <a className="text-slate-500 hover:text-indigo-600">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </a>
        </Link>
        <h1 className="text-xl font-bold text-slate-800">交易明细 (Transactions)</h1>
      </header>

      <main className="p-4 max-w-4xl mx-auto">
        {loading ? (
          <div className="text-center py-10 text-slate-500">Loading transactions...</div>
        ) : transactions.length > 0 ? (
          <div className="space-y-3">
            {transactions.map((txn) => (
              <div key={txn.id} className="bg-white p-4 rounded-xl shadow-sm flex justify-between items-center">
                <div>
                  <div className="font-semibold text-slate-800">{txn.category}</div>
                  <div className="text-xs text-slate-400">{txn.date}</div>
                </div>
                <div className={`font-bold ${txn.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {txn.type === 'income' ? '+' : '-'} ¥ {txn.amount.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-slate-400">
            <p className="text-4xl mb-2">📭</p>
            <p>暂无交易记录 (No transactions yet)</p>
            <Link href="/add">
              <a className="text-indigo-600 font-medium mt-4 inline-block hover:underline">记一笔</a>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
