import { useMemo, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'

// Browser version of the logic in my Python notebook (Gpay_Expenses_Sharing.ipynb):
// 3 friends, equal share = total / 3, then a two-pointer greedy settlement.
const FRIENDS = ['Naveen', 'Raj', 'Hari']
const TYPES = ['Accommodation', 'Meals', 'Travel']
const r2 = (n) => Math.round(n * 100) / 100

// Same sample data as the notebook run.
const SAMPLE = [
  { type: 'Travel', who: 'Naveen', amount: '8500' },
  { type: 'Meals', who: 'Raj', amount: '565' },
  { type: 'Accommodation', who: 'Hari', amount: '4200' },
  { type: 'Meals', who: 'Raj', amount: '645' },
]

function settle(rows) {
  const errors = []
  const valid = []
  rows.forEach((r, i) => {
    const amount = Number(r.amount)
    if (!FRIENDS.includes(r.who)) errors.push(`Expense ${i + 1}: invalid friend name.`)
    else if (!r.amount || !Number.isFinite(amount) || amount <= 0) errors.push(`Expense ${i + 1}: enter an amount greater than 0.`)
    else valid.push({ who: r.who, amount })
  })
  const paid = { Naveen: 0, Raj: 0, Hari: 0 }
  let total = 0
  valid.forEach((e) => {
    paid[e.who] += e.amount
    total += e.amount
  })
  const share = total / FRIENDS.length
  const debtors = []
  const creditors = []
  FRIENDS.forEach((name) => {
    const bal = r2(paid[name] - share)
    if (bal < 0) debtors.push([name, -bal])
    else if (bal > 0) creditors.push([name, bal])
  })
  const payments = []
  let i = 0
  let j = 0
  while (i < debtors.length && j < creditors.length) {
    const amt = Math.min(debtors[i][1], creditors[j][1])
    payments.push({ from: debtors[i][0], to: creditors[j][0], amount: r2(amt) })
    debtors[i][1] = r2(debtors[i][1] - amt)
    creditors[j][1] = r2(creditors[j][1] - amt)
    if (debtors[i][1] <= 0.005) i += 1
    if (creditors[j][1] <= 0.005) j += 1
  }
  return { errors, total: r2(total), share: r2(share), payments }
}

export default function ExpenseDemo() {
  const [rows, setRows] = useState(SAMPLE)
  const result = useMemo(() => settle(rows), [rows])
  const update = (i, key, value) => setRows((rs) => rs.map((r, k) => (k === i ? { ...r, [key]: value } : r)))

  return (
    <div id="gpay-demo" className="glass hud mt-14 scroll-mt-24 rounded-2xl p-6 md:p-8">
      <p className="kicker text-[0.7rem]">Live demo</p>
      <h3 className="mt-1 text-2xl font-bold">Google Pay Expense Sharing: try it</h3>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        A browser version of the same logic as my Python notebook: three friends (Naveen, Raj, Hari) split trip costs equally and settle with the fewest payments. It starts with the notebook's sample run. Edit the numbers to see it recalculate.
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <ul className="space-y-3">
            {rows.map((r, i) => (
              <li key={i} className="grid grid-cols-[1fr_1fr] items-center gap-2 sm:grid-cols-[1.2fr_1fr_1fr_auto]">
                <select aria-label={`Expense ${i + 1} type`} className="field" value={r.type} onChange={(e) => update(i, 'type', e.target.value)}>
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
                <select aria-label={`Expense ${i + 1} paid by`} className="field" value={r.who} onChange={(e) => update(i, 'who', e.target.value)}>
                  {FRIENDS.map((f) => <option key={f}>{f}</option>)}
                </select>
                <input
                  aria-label={`Expense ${i + 1} amount in rupees`}
                  className="field" type="number" min="0" step="any" inputMode="decimal" placeholder="Amount (Rs.)"
                  value={r.amount} onChange={(e) => update(i, 'amount', e.target.value)}
                />
                <button
                  type="button" aria-label={`Remove expense ${i + 1}`} className="icon-btn h-11 w-11"
                  onClick={() => setRows((rs) => rs.filter((_, k) => k !== i))}
                >
                  <Trash2 size={16} />
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRows((rs) => [...rs, { type: 'Meals', who: 'Naveen', amount: '' }])}>
              <Plus size={16} /> Add expense
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setRows(SAMPLE)}>
              Reset to notebook sample
            </button>
          </div>
          {result.errors.length > 0 && (
            <ul className="mt-4 space-y-1 text-sm text-red-400" role="alert">
              {result.errors.map((e) => <li key={e}>{e}</li>)}
            </ul>
          )}
        </div>

        <div className="rounded-xl border border-white/10 bg-bg/60 p-5" aria-live="polite">
          <p className="kicker text-[0.68rem]">Expense summary</p>
          <p className="mt-3 text-sm text-white/80">Total expense: <b className="text-white">Rs. {result.total}</b></p>
          <p className="text-sm text-white/80">Each person's share: <b className="text-white">Rs. {result.share}</b></p>
          <p className="kicker mt-5 text-[0.68rem]">Final settlement</p>
          {result.payments.length === 0 ? (
            <p className="mt-2 text-sm text-muted">Nothing to settle.</p>
          ) : (
            <ul className="mt-2 space-y-2 text-sm">
              {result.payments.map((p) => (
                <li key={p.from + p.to} className="rounded-lg bg-cyan/10 px-3 py-2 text-cyan">
                  {p.from} should pay Rs. {p.amount} to {p.to}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}