import { AlertTriangle, CheckCircle2 } from 'lucide-react'

export default function RulesPanel({ rules }) {
  return (
    <aside className="panel flex h-full flex-col rounded-2xl p-4 md:p-5">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="panel-title font-display text-xs text-emerald-300/70">
            MONITOR REGULI
          </p>
          <h2 className="font-display text-xl tracking-[0.14em] text-emerald-100">
            PROTOCOALE ACTIVE
          </h2>
        </div>
        <p className="max-w-[14rem] text-right text-sm text-emerald-200/60">
          Regulile rămân active. O acțiune nouă poate reaprinde o regulă veche.
        </p>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-auto pr-1">
        {rules.map((rule) => (
          <article
            key={rule.id}
            className={`rule-enter rounded-xl border px-4 py-3 ${
              rule.ok
                ? 'border-emerald-400/40 bg-emerald-400/10'
                : 'rule-fail border-red-400/50 bg-red-500/10'
            }`}
          >
            <div className="mb-1 flex items-center justify-between gap-3">
              <p className="font-mono-tech text-xs tracking-[0.2em] text-emerald-200/70">
                {rule.code} · {rule.title}
              </p>
              {rule.ok ? (
                <span className="inline-flex items-center gap-1 text-sm text-emerald-300">
                  <CheckCircle2 size={16} />
                  STABIL
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-sm text-red-300">
                  <AlertTriangle size={16} />
                  ÎNCĂLCAT
                </span>
              )}
            </div>
            <p className={`text-[15px] leading-snug ${rule.ok ? 'text-emerald-50' : 'text-red-50'}`}>
              {rule.hint}
            </p>
          </article>
        ))}
      </div>
    </aside>
  )
}
