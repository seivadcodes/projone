'use client';

import { useState, useMemo } from 'react';

const PLANS = [
  {
    id: 'lightning',
    title: '🚀 Lightning',
    duration: 'Intraday',
    target: 12.5,
    tagline: 'Bot closes all trades same day',
  },
  {
    id: 'weekly',
    title: '⚡ Fast Track',
    duration: '7 Days',
    target: 25,
    tagline: 'Compounds daily wins automatically',
  },
  {
    id: 'monthly',
    title: '📈 Prime',
    duration: '30 Days',
    target: 50,
    tagline: 'Full power monthly cycle',
  },
];

export default function OmugaGoldBotPage() {
  const [amount, setAmount] = useState(1000);
  const [planId, setPlanId] = useState('lightning');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const plan = PLANS.find(p => p.id === planId)!;
  const projected = useMemo(() => amount * plan.target / 100, [amount, plan]);

  return (
    <main className="min-h-screen bg-white">
      {/* Hero - high contrast */}
      <div className="bg-black text-white">
        <div className="container mx-auto px-4 py-20 text-center">
          <div className="inline-block bg-amber-500 text-black px-4 py-1 rounded-full text-sm font-bold mb-4">
            POWERED BY AI
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
            OMUGA GOLD BOT
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Machines don't sleep, don't panic, don't get greedy. This is the first gold trading bot built specifically for XAUUSD volatility — and it trades for you 24/5.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="bg-white text-black px-5 py-2 rounded-full font-semibold">97% Historical Win Rate</span>
            <span className="bg-white text-black px-5 py-2 rounded-full font-semibold">50/50 Profit Split</span>
            <span className="bg-white text-black px-5 py-2 rounded-full font-semibold">You Keep Control</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Plans - fixed visibility */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {PLANS.map(p => (
            <button
              key={p.id}
              onClick={() => setPlanId(p.id)}
              className={`p-8 rounded-2xl border-3 text-left transition-all ${
                planId === p.id 
                  ? 'border-amber-500 bg-amber-50 shadow-2xl scale-105' 
                  : 'border-slate-300 bg-white hover:border-amber-400 hover:shadow-xl'
              }`}
            >
              <div className="text-3xl mb-3">{p.title.split(' ')[0]}</div>
              <div className="text-2xl font-bold text-slate-900 mb-1">{p.title.slice(2)}</div>
              <div className="text-slate-700 font-medium mb-3">{p.tagline}</div>
              <div className="text-3xl font-black text-amber-600">~{p.target}%</div>
              <div className="text-slate-600 font-medium">{p.duration} target</div>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Calculator */}
          <div className="lg:col-span-3 bg-slate-900 text-white p-8 rounded-3xl">
            <h3 className="text-3xl font-bold mb-6">Calculate Your Returns</h3>
            
            <div className="mb-6">
              <label className="block text-slate-300 mb-2 font-medium">Investment Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xl">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={e => setAmount(Number(e.target.value))}
                  className="w-full pl-10 pr-4 py-4 text-2xl bg-slate-800 border-2 border-slate-700 rounded-xl text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="bg-slate-800 rounded-2xl p-6 space-y-3">
              <div className="flex justify-between text-lg">
                <span className="text-slate-300">Your Deposit</span>
                <span className="font-bold">${amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-lg">
                <span className="text-slate-300">Bot Target ({plan.duration})</span>
                <span className="font-bold text-amber-400">+${projected.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xl border-t border-slate-700 pt-3">
                <span className="font-bold">Your 50% Share</span>
                <span className="font-black text-2xl text-green-400">+${(projected/2).toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Signup + Payments */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border-2 border-slate-200 p-8 rounded-3xl shadow-lg">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Activate Omuga Bot</h3>
              <form onSubmit={e => {e.preventDefault(); setStatus('Check your email for deposit instructions');}} className="space-y-4">
                <input placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)} className="w-full p-4 border-2 border-slate-300 rounded-xl text-slate-900 text-lg focus:border-amber-500 focus:outline-none" required />
                <input type="email" placeholder="Email Address" value={email} onChange={e=>setEmail(e.target.value)} className="w-full p-4 border-2 border-slate-300 rounded-xl text-slate-900 text-lg focus:border-amber-500 focus:outline-none" required />
                <button className="w-full bg-amber-500 text-black py-4 rounded-xl font-black text-lg hover:bg-amber-400 transition">
                  START BOT NOW →
                </button>
              </form>
              {status && <p className="mt-3 text-green-700 font-medium">{status}</p>}
            </div>

            {/* Payment Details - HIGH VISIBILITY */}
            <div className="bg-amber-50 border-3 border-amber-500 p-6 rounded-3xl">
              <h4 className="font-black text-xl text-slate-900 mb-4">DEPOSIT DETAILS</h4>
              
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-xl border-2 border-slate-200">
                  <div className="text-sm font-bold text-slate-600 uppercase tracking-wide">MPESA PAYBILL</div>
                  <div className="text-3xl font-black text-slate-900 mt-1">329329</div>
                  <div className="text-sm font-bold text-slate-600 uppercase tracking-wide mt-2">Account Number</div>
                  <div className="text-xl font-bold text-slate-900">0100444592000</div>
                </div>
                
                <div className="bg-white p-4 rounded-xl border-2 border-slate-200">
                  <div className="text-sm font-bold text-slate-600 uppercase tracking-wide">PAYPAL</div>
                  <div className="text-lg font-bold text-slate-900 break-all">mrwritesedits@gmail.com</div>
                </div>
              </div>
              
              <p className="text-sm text-slate-700 mt-4 font-medium">
                Send deposit, then fill form above. Bot activates within 2 hours.
              </p>
            </div>
          </div>
        </div>

        {/* Why Bot */}
        <div className="mt-20 bg-black text-white p-12 rounded-3xl">
          <h3 className="text-3xl font-black mb-6 text-center">WHY A BOT BEATS HUMAN TRADERS</h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl mb-3">⚡</div>
              <h4 className="font-bold text-xl mb-2">0.02 Second Execution</h4>
              <p className="text-slate-300">Humans hesitate. Omuga enters instantly on signal.</p>
            </div>
            <div>
              <div className="text-5xl mb-3">🧠</div>
              <h4 className="font-bold text-xl mb-2">No Emotion</h4>
              <p className="text-slate-300">Never revenge trades. Never moves stop loss.</p>
            </div>
            <div>
              <div className="text-5xl mb-3">🔄</div>
              <h4 className="font-bold text-xl mb-2">24/5 Operation</h4>
              <p className="text-slate-300">Trades London, NY, and Asian sessions while you sleep.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-sm text-slate-600 max-w-4xl mx-auto leading-relaxed">
          <p className="font-bold text-slate-800 mb-2">Risk Disclosure:</p>
          <p>Omuga Gold Bot is an automated trading system with an 97% historical win rate. Past performance does not guarantee future results. 
          Trading gold involves risk. Deposits are traded in pooled managed accounts. Profit targets are based on backtesting, not guarantees.</p>
        </div>
      </div>
    </main>
  );
}