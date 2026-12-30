'use client'

import React, { useState } from 'react'
import { Percent } from 'lucide-react'
import BulkModeToggle from '@/components/ui/BulkModeToggle'

type Mode = 'percent-of' | 'percentage-off'

const money = (v: number) => (Number.isFinite(v) ? v.toFixed(2) : '—')

// Sale price for common discounts on a 100-unit price: pay = 100 x (1 - off/100)
const DISCOUNT_TABLE = [5, 10, 15, 20, 25, 30, 40, 50, 75].map((off) => ({
  off,
  save: off,
  pay: 100 - off,
}))

export default function PercentageCalc() {
  const [mode, setMode] = useState<Mode>('percentage-off')
  const [num1, setNum1] = useState('25')
  const [num2, setNum2] = useState('80')
  const [isBulkMode, setIsBulkMode] = useState(false)
  const [bulkInput, setBulkInput] = useState('')
  const [bulkResults, setBulkResults] = useState<{ line: string; n1: string; n2: string; res: string }[]>([])

  const pct = parseFloat(num1)
  const base = parseFloat(num2)
  const percentOf = (pct / 100) * base
  const savings = percentOf
  const salePrice = base - savings

  const calcBulk = () => {
    if (!bulkInput.trim()) return
    const results = bulkInput
      .split('\n')
      .map((line) => {
        if (!line.trim()) return null
        const nums = line.match(/-?\d+(\.\d+)?/g)
        if (nums && nums.length >= 2) {
          const val = (parseFloat(nums[0]) / 100) * parseFloat(nums[1])
          return { line, n1: nums[0], n2: nums[1], res: val.toFixed(2) }
        }
        return null
      })
      .filter(Boolean) as { line: string; n1: string; n2: string; res: string }[]
    setBulkResults(results)
  }

  const inputClass =
    'w-28 p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-[#1E2D47] rounded-2xl text-sm font-bold text-center outline-none'
  const labelClass = 'text-xs font-black uppercase tracking-widest text-gray-400'

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-between items-center gap-3 px-2">
        <div className="flex gap-2" role="tablist" aria-label="Calculator mode">
          {(
            [
              ['percentage-off', 'Percentage off / discount'],
              ['percent-of', 'What is X% of Y?'],
            ] as [Mode, string][]
          ).map(([value, label]) => (
            <button
              key={value}
              role="tab"
              aria-selected={mode === value}
              onClick={() => setMode(value)}
              className={
                mode === value
                  ? 'px-4 py-2 rounded-full bg-blue-600 text-white text-xs font-bold'
                  : 'px-4 py-2 rounded-full border border-gray-200 dark:border-[#1E2D47] text-xs font-bold text-gray-600 dark:text-[#8A9BBE]'
              }
            >
              {label}
            </button>
          ))}
        </div>
        {mode === 'percent-of' && (
          <BulkModeToggle isBulkMode={isBulkMode} setIsBulkMode={setIsBulkMode} featureName="Bulk Percentage Calc" />
        )}
      </div>

      <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-[#00D4B4]">
            <Percent className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-black uppercase tracking-widest text-gray-900 dark:text-white">
            {mode === 'percentage-off' ? 'Percentage Off Calculator' : 'Percentage Calculator'}
          </h3>
        </div>

        {mode === 'percent-of' && isBulkMode ? (
          <div className="flex flex-col md:flex-row items-center gap-4">
            <textarea
              value={bulkInput}
              onChange={(e) => setBulkInput(e.target.value)}
              placeholder={'10 100 (which means 10% of 100)\n50 200 (which means 50% of 200)...'}
              className="flex-1 w-full h-32 p-4 bg-gray-50 dark:bg-[#0B1120] border border-gray-100 dark:border-[#1E2D47] rounded-2xl text-sm font-mono outline-none whitespace-pre"
            />
            <button
              onClick={calcBulk}
              className="w-full md:w-auto px-12 py-4 bg-blue-600 text-white rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-blue-700 transition-all"
            >
              Calculate
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-4">
            {mode === 'percentage-off' ? (
              <>
                <input type="number" value={num1} onChange={(e) => setNum1(e.target.value)} className={inputClass} aria-label="Percent off" />
                <span className={labelClass}>% off</span>
                <input type="number" value={num2} onChange={(e) => setNum2(e.target.value)} className={inputClass} aria-label="Original price" />
              </>
            ) : (
              <>
                <span className={labelClass}>What is</span>
                <input type="number" value={num1} onChange={(e) => setNum1(e.target.value)} className={inputClass} aria-label="Percent" />
                <span className={labelClass}>% of</span>
                <input type="number" value={num2} onChange={(e) => setNum2(e.target.value)} className={inputClass} aria-label="Number" />
              </>
            )}
          </div>
        )}
      </div>

      {mode === 'percentage-off' && (
        <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-8 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">You pay</div>
              <div className="text-5xl font-black text-blue-600 dark:text-[#00D4B4]">{money(salePrice)}</div>
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">You save</div>
              <div className="text-5xl font-black text-gray-900 dark:text-white">{money(savings)}</div>
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">Original price</div>
              <div className="text-5xl font-black text-gray-400">{money(base)}</div>
            </div>
          </div>
          <p className="mt-6 text-sm text-gray-500 dark:text-[#8A9BBE] text-center">
            Sale price = price × (1 − percent off ÷ 100). For example, 25% off 80 saves 20.00, so you pay 60.00;
            15% off 240 saves 36.00, so you pay 204.00.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="text-left text-xs font-black uppercase tracking-widest text-gray-400 pb-3">
                Discount calculator percent table — on a price of 100
              </caption>
              <thead>
                <tr className="border-b border-gray-100 dark:border-[#1E2D47] text-left text-gray-400">
                  <th className="py-2 pr-4 font-bold">Percent off</th>
                  <th className="py-2 pr-4 font-bold">You save</th>
                  <th className="py-2 font-bold">You pay</th>
                </tr>
              </thead>
              <tbody>
                {DISCOUNT_TABLE.map((row) => (
                  <tr key={row.off} className="border-b border-gray-50 dark:border-[#1E2D47]/50">
                    <td className="py-2 pr-4 font-bold">{row.off}% off</td>
                    <td className="py-2 pr-4">{row.save.toFixed(2)}</td>
                    <td className="py-2">{row.pay.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs text-gray-400">
              For any other price, scale the table: 20% off means you pay 80% of the price, so 20% off 45 is
              45 × 0.80 = 36.00. Stacked discounts multiply, they do not add: 20% off then 10% off is
              0.80 × 0.90 = 0.72, a 28% total discount, not 30%.
            </p>
          </div>
        </div>
      )}

      {mode === 'percent-of' && !isBulkMode && (
        <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-12 shadow-sm text-center">
          <div className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">The Result is</div>
          <div className="text-6xl font-black text-blue-600 dark:text-[#00D4B4]">{money(percentOf)}</div>
        </div>
      )}

      {mode === 'percent-of' && isBulkMode && bulkResults.length > 0 && (
        <div className="bg-white dark:bg-[#0D1526] border border-gray-100 dark:border-[#1E2D47] rounded-3xl p-8 shadow-sm">
          <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-4">Bulk Percentage Calculations</h3>
          <div className="space-y-4 max-h-[400px] overflow-auto">
            {bulkResults.map((res, i) => (
              <div key={i} className="p-4 bg-gray-50 dark:bg-[#0B1120] rounded-xl border border-gray-100 dark:border-[#1E2D47] flex justify-between items-center">
                <span className="text-xs font-medium text-gray-500 dark:text-[#8A9BBE]">{res.n1}% of {res.n2} =</span>
                <span className="text-xl font-black text-blue-600">{res.res}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
