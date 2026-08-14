import type { ImpactStat } from '../../types'

function StatCard({ stat }: { stat: ImpactStat }) {
  return (
    <div className="bg-paper border border-ink/10 p-8">
      <div className="font-display text-4xl md:text-5xl text-ink">
        {stat.value}
        <span className="text-rust">{stat.suffix}</span>
      </div>
      <p className="mt-3 text-ink/65 text-sm leading-relaxed">{stat.label}</p>
    </div>
  )
}

export default StatCard
