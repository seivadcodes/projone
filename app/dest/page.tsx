'use client'

import React, { useState, useEffect } from 'react'

type Question = { id: string; text: string; type: 'text' | 'choice'; options?: string[] }
type Participant = { id: string; name: string; earned: number }
type Survey = {
  id: string
  title: string
  description: string
  questions: Question[]
  status: 'open' | 'closed'
  price: number
  budget: number
  participants: Participant[]
  totalDistributed: number
  owner: string
}
type Tx = { id: string; type: 'earn' | 'transfer_out' | 'transfer_in' | 'payout' | 'spend'; amount: number; note: string; date: string }

const initialSurveys: Survey[] = [
  {
    id: 's1',
    title: 'Mobile Money Habits Kenya',
    description: '5 min survey about M-Pesa and Airtel Money usage',
    questions: [
      { id: 'q1', text: 'Which mobile money do you use most?', type: 'choice', options: ['M-Pesa', 'Airtel Money', 'T-Kash', 'Other'] },
      { id: 'q2', text: 'How many transactions per week?', type: 'choice', options: ['0-5', '6-15', '16+'] },
      { id: 'q3', text: 'What would improve your experience?', type: 'text' }
    ],
    status: 'open',
    price: 4500,
    budget: 15000,
    participants: [{ id: 'u2', name: 'Amina', earned: 30 }, { id: 'u3', name: 'Brian', earned: 30 }],
    totalDistributed: 0,
    owner: 'client_acme'
  },
  {
    id: 's2',
    title: 'Nairobi Commute Survey',
    description: 'Transport choices and spending',
    questions: [
      { id: 'q1', text: 'Primary commute mode?', type: 'choice', options: ['Matatu', 'Boda', 'Car', 'Walk'] },
      { id: 'q2', text: 'Daily spend on transport (KES)?', type: 'text' }
    ],
    status: 'closed',
    price: 3200,
    budget: 8000,
    participants: [{ id: 'u_you', name: 'You', earned: 20 }, { id: 'u4', name: 'Wanjiku', earned: 20 }],
    totalDistributed: 3200,
    owner: 'client_safiri'
  }
]

export default function Page() {
  const [tab, setTab] = useState<'respond' | 'wallet' | 'client' | 'market'>('respond')
  const [user, setUser] = useState({ id: 'u_you', name: 'You', points: 1240, kes: 15000 })
  const [surveys, setSurveys] = useState<Survey[]>(initialSurveys)
  const [txs, setTxs] = useState<Tx[]>([
    { id: 't1', type: 'earn', amount: 30, note: 'Completed Mobile Money Habits', date: new Date().toISOString() }
  ])
  const [activeSurvey, setActiveSurvey] = useState<Survey | null>(null)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [transferTo, setTransferTo] = useState('')
  const [transferAmt, setTransferAmt] = useState('')
  const [newSurvey, setNewSurvey] = useState({ title: '', desc: '', budget: '', price: '' })

  useEffect(() => {
    const saved = localStorage.getItem('survey_app')
    if (saved) {
      const data = JSON.parse(saved)
      setUser(data.user); setSurveys(data.surveys); setTxs(data.txs)
    }
  }, [])
  useEffect(() => {
    localStorage.setItem('survey_app', JSON.stringify({ user, surveys, txs }))
  }, [user, surveys, txs])

  const earnPoints = (amount: number, note: string) => {
    setUser(u => ({ ...u, points: u.points + amount }))
    setTxs(t => [{ id: Math.random().toString(36).slice(2), type: 'earn', amount, note, date: new Date().toISOString() }, ...t])
  }

  const submitSurvey = () => {
    if (!activeSurvey) return
    const pointsEarned = activeSurvey.questions.length * 10
    const updated = surveys.map(s => s.id === activeSurvey.id ? {
      ...s,
      participants: [...s.participants, { id: user.id, name: user.name, earned: pointsEarned }]
    } : s)
    setSurveys(updated)
    earnPoints(pointsEarned, `Completed ${activeSurvey.title}`)
    setActiveSurvey(null); setAnswers({})
  }

  const transfer = () => {
    const amt = parseInt(transferAmt)
    if (!transferTo || !amt || amt <= 0 || amt > user.points) return alert('Check recipient and amount')
    setUser(u => ({ ...u, points: u.points - amt }))
    setTxs(t => [{ id: Math.random().toString(36).slice(2), type: 'transfer_out', amount: amt, note: `To ${transferTo}`, date: new Date().toISOString() }, ...t])
    setTransferTo(''); setTransferAmt('')
    alert(`Transferred ${amt} points to ${transferTo}. They can pay you off-platform in cash if you agreed.`)
  }

  const createHireSurvey = () => {
    if (!newSurvey.title || !newSurvey.budget) return
    const s: Survey = {
      id: Math.random().toString(36).slice(2),
      title: newSurvey.title,
      description: newSurvey.desc,
      questions: [{ id: 'q1', text: 'Sample question?', type: 'text' }],
      status: 'open',
      price: parseInt(newSurvey.price) || 0,
      budget: parseInt(newSurvey.budget),
      participants: [],
      totalDistributed: 0,
      owner: user.id
    }
    setSurveys([s, ...surveys])
    setUser(u => ({ ...u, kes: u.kes - s.budget }))
    setTxs(t => [{ id: Math.random().toString(36).slice(2), type: 'spend', amount: s.budget, note: `Hired survey: ${s.title}`, date: new Date().toISOString() }, ...t])
    setNewSurvey({ title: '', desc: '', budget: '', price: '' })
  }

  const buyResults = (survey: Survey) => {
    if (user.kes < survey.price) return alert('Insufficient KES balance')
    setUser(u => ({ ...u, kes: u.kes - survey.price }))
    
    // Distribute to participants
    const totalParticipants = survey.participants.length || 1
    const share = Math.floor(survey.price / totalParticipants)
    
    const updated = surveys.map(s => s.id === survey.id ? { ...s, totalDistributed: s.totalDistributed + survey.price } : s)
    setSurveys(updated)
    
    const me = survey.participants.find(p => p.id === user.id)
    if (me) {
      setUser(u => ({ ...u, points: u.points + share }))
      setTxs(t => [{ id: Math.random().toString(36).slice(2), type: 'payout', amount: share, note: `Payout from ${survey.title}`, date: new Date().toISOString() }, ...t])
    }
    setTxs(t => [{ id: Math.random().toString(36).slice(2), type: 'spend', amount: survey.price, note: `Bought results: ${survey.title}`, date: new Date().toISOString() }, ...t])
    alert(`Paid KES ${survey.price}. ${share} points distributed to each participant.`)
  }

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-gray-800 sticky top-0 bg-gray-950/80 backdrop-blur z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold">SurveyPoints</h1>
          <nav className="flex gap-2">
            {(['respond','wallet','client','market'] as const).map(t => (
              <button key={t} onClick={() => setTab(t)} className={`px-3 py-1.5 rounded-lg text-sm capitalize ${tab===t ? 'bg-white text-black' : 'hover:bg-gray-800'}`}>{t}</button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {tab === 'respond' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Available Surveys</h2>
              <div className="text-sm text-gray-400">Your points: <span className="text-emerald-400 font-mono">{user.points}</span></div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {surveys.filter(s => s.status==='open').map(s => (
                <div key={s.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                  <h3 className="font-semibold text-lg">{s.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">{s.description}</p>
                  <div className="flex justify-between mt-4 text-sm">
                    <span>{s.questions.length} questions • {s.questions.length * 10} pts</span>
                    <span>{s.participants.length} participants</span>
                  </div>
                  <button onClick={() => setActiveSurvey(s)} className="mt-4 w-full bg-emerald-600 hover:bg-emerald-500 rounded-lg py-2 font-medium">Take Survey</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'wallet' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <h3 className="font-semibold mb-4">Wallet</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div><div className="text-gray-400 text-sm">Points</div><div className="text-3xl font-mono text-emerald-400">{user.points}</div></div>
                  <div><div className="text-gray-400 text-sm">KES Balance</div><div className="text-3xl font-mono">{user.kes.toLocaleString()}</div></div>
                </div>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <h3 className="font-semibold mb-3">Transfer Points</h3>
                <p className="text-sm text-gray-400 mb-4">Send to any user ID. You can agree privately to sell for M-Pesa, this platform only moves points.</p>
                <div className="flex gap-2">
                  <input value={transferTo} onChange={e=>setTransferTo(e.target.value)} placeholder="Recipient user ID" className="flex-1 bg-gray-800 rounded-lg px-3 py-2 outline-none"/>
                  <input value={transferAmt} onChange={e=>setTransferAmt(e.target.value)} placeholder="Amount" type="number" className="w-32 bg-gray-800 rounded-lg px-3 py-2 outline-none"/>
                  <button onClick={transfer} className="bg-white text-black px-4 rounded-lg font-medium">Send</button>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h3 className="font-semibold mb-3">History</h3>
              <div className="space-y-2 max-h-96 overflow-auto">
                {txs.map(tx => (
                  <div key={tx.id} className="flex justify-between text-sm border-b border-gray-800 py-2">
                    <div><div className="capitalize">{tx.type.replace('_',' ')}</div><div className="text-gray-500 text-xs">{tx.note}</div></div>
                    <div className={`font-mono ${tx.type.includes('out')||tx.type==='spend' ? 'text-red-400' : 'text-emerald-400'}`}>{tx.type.includes('out')||tx.type==='spend' ? '-' : '+'}{tx.amount}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'client' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h3 className="font-semibold mb-4">Hire Us for a Survey</h3>
              <div className="space-y-3">
                <input value={newSurvey.title} onChange={e=>setNewSurvey({...newSurvey, title:e.target.value})} placeholder="Survey title" className="w-full bg-gray-800 rounded-lg px-3 py-2"/>
                <textarea value={newSurvey.desc} onChange={e=>setNewSurvey({...newSurvey, desc:e.target.value})} placeholder="Description" className="w-full bg-gray-800 rounded-lg px-3 py-2 h-20"/>
                <div className="grid grid-cols-2 gap-3">
                  <input value={newSurvey.budget} onChange={e=>setNewSurvey({...newSurvey, budget:e.target.value})} placeholder="Budget KES" type="number" className="bg-gray-800 rounded-lg px-3 py-2"/>
                  <input value={newSurvey.price} onChange={e=>setNewSurvey({...newSurvey, price:e.target.value})} placeholder="Resale price KES" type="number" className="bg-gray-800 rounded-lg px-3 py-2"/>
                </div>
                <button onClick={createHireSurvey} className="w-full bg-white text-black py-2 rounded-lg font-medium">Create & Fund</button>
                <p className="text-xs text-gray-500">Budget is held to pay participants. When others buy your results, revenue is distributed to respondents by points.</p>
              </div>
            </div>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <h3 className="font-semibold mb-4">Your Surveys</h3>
              {surveys.filter(s=>s.owner===user.id).map(s=>(
                <div key={s.id} className="border-b border-gray-800 py-3">
                  <div className="font-medium">{s.title}</div>
                  <div className="text-sm text-gray-400">{s.participants.length} participants • KES {s.totalDistributed} distributed</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'market' && (
          <div>
            <h2 className="text-2xl font-semibold mb-6">Survey Marketplace</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {surveys.filter(s=>s.status==='closed' || s.participants.length>0).map(s=>(
                <div key={s.id} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                  <h3 className="font-semibold">{s.title}</h3>
                  <p className="text-gray-400 text-sm">{s.description}</p>
                  <div className="flex justify-between mt-3 text-sm"><span>{s.participants.length} responses</span><span>KES {s.price}</span></div>
                  <button onClick={()=>buyResults(s)} className="mt-4 w-full bg-white text-black rounded-lg py-2 font-medium">Buy Results</button>
                  <p className="text-xs text-gray-500 mt-2">Payment goes to participants proportional to their earned points.</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {activeSurvey && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl max-w-lg w-full p-6">
            <h3 className="text-xl font-semibold mb-1">{activeSurvey.title}</h3>
            <p className="text-gray-400 text-sm mb-4">Earn {activeSurvey.questions.length * 10} points</p>
            <div className="space-y-4 max-h-80 overflow-auto">
              {activeSurvey.questions.map(q=>(
                <div key={q.id}>
                  <label className="text-sm">{q.text}</label>
                  {q.type==='text' ? (
                    <input value={answers[q.id]||''} onChange={e=>setAnswers({...answers, [q.id]:e.target.value})} className="w-full mt-1 bg-gray-800 rounded-lg px-3 py-2"/>
                  ) : (
                    <select value={answers[q.id]||''} onChange={e=>setAnswers({...answers, [q.id]:e.target.value})} className="w-full mt-1 bg-gray-800 rounded-lg px-3 py-2">
                      <option value="">Select...</option>
                      {q.options?.map(o=><option key={o} value={o}>{o}</option>)}
                    </select>
                  )}
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-6">
              <button onClick={()=>setActiveSurvey(null)} className="flex-1 bg-gray-800 py-2 rounded-lg">Cancel</button>
              <button onClick={submitSurvey} className="flex-1 bg-emerald-600 py-2 rounded-lg font-medium">Submit & Earn</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}