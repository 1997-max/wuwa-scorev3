"use client"

import { useState } from "react"

export default function Page() {
  const [atk, setAtk] = useState(1500)
  const [critRate, setCritRate] = useState(60)
  const [critDmg, setCritDmg] = useState(240)
  const [energy, setEnergy] = useState(120)

  const [ranking, setRanking] = useState<number[]>([])

  const score =
    atk * 1 + critRate * 2.2 + critDmg * 1.6 + energy * 0.5

  const rank =
    score >= 700 ? "SS" :
    score >= 600 ? "S" :
    score >= 500 ? "A" :
    score >= 400 ? "B" : "C"

  return (
    <main className="min-h-screen bg-black text-white p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">鳴潮スコアチェッカー</h1>

      <div className="bg-gray-900 p-6 rounded-xl w-full max-w-md space-y-4">

        <input className="w-full p-2 rounded bg-black border"
          value={atk} onChange={(e) => setAtk(Number(e.target.value))}
          placeholder="攻撃力"
        />

        <input className="w-full p-2 rounded bg-black border"
          value={critRate} onChange={(e) => setCritRate(Number(e.target.value))}
          placeholder="会心率"
        />

        <input className="w-full p-2 rounded bg-black border"
          value={critDmg} onChange={(e) => setCritDmg(Number(e.target.value))}
          placeholder="会心ダメ"
        />

        <input className="w-full p-2 rounded bg-black border"
          value={energy} onChange={(e) => setEnergy(Number(e.target.value))}
          placeholder="共鳴効率"
        />

        <div className="text-center mt-4">
          <h2 className="text-xl">スコア: {Math.round(score)}</h2>
          <h3 className="text-lg text-yellow-400">ランク: {rank}</h3>
        </div>

        <button
          className="bg-blue-500 p-2 rounded mt-4 w-full"
          onClick={() => {
            const newRank = [...ranking, score].sort((a, b) => b - a).slice(0, 10)
            setRanking(newRank)
          }}
        >
          保存（ランキング）
        </button>

        <div className="mt-6">
          <h2>ランキング</h2>
          {ranking.map((r, i) => (
            <p key={i}>{i + 1}位: {Math.round(r)}</p>
          ))}
        </div>

        <div className="mt-4 text-sm">
          <p>攻撃: {atk}</p>
          <p>会心率: {critRate}</p>
          <p>会心ダメ: {critDmg}</p>
          <p>効率: {energy}</p>
        </div>

      </div>
    </main>
  )
}
