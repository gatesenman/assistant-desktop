import type { MessageUsage, UsageNumbers } from './types'

export function fmtTokens(n: number): string {
  if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'M'
  if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e4 ? 0 : 1) + 'k'
  return String(Math.round(n))
}

function signedMoney(n: number, symbol: string, tiny: number, mid: number, tinyDigits: number, midDigits: number): string {
  if (!Number.isFinite(n) || n === 0) return symbol + '0'
  const sign = n < 0 ? '-' : ''
  const a = Math.abs(n)
  if (a < tiny) return sign + '<' + symbol + String(tiny)
  if (a < mid) return sign + symbol + a.toFixed(tinyDigits)
  if (a < 1) return sign + symbol + a.toFixed(midDigits)
  return sign + symbol + a.toFixed(2)
}

export function fmtUsd(n: number): string {
  return signedMoney(n, '$', 0.0001, 0.01, 4, 3)
}

export function fmtCny(usd: number, rate = 7.1): string {
  return signedMoney(usd * (rate || 7.1), '¥', 0.001, 1, 3, 3)
}

/** 缓存命中率（输入中命中缓存的比例） */
export function hitRate(u: UsageNumbers): number {
  if (!(u.input > 0) || !Number.isFinite(u.cacheHit)) return 0
  const r = u.cacheHit / u.input
  if (!Number.isFinite(r) || r < 0) return 0
  return r > 1 ? 1 : r
}

/** 一行用量说明：「输入 12.3k（缓存命中 80%）· 输出 512 · $0.0021 ≈ ¥0.015」 */
export function usageLine(u: MessageUsage, rate = 7.1): string {
  const parts = [`输入 ${fmtTokens(u.input)}${u.cacheHit ? `（缓存命中 ${Math.round(hitRate(u) * 100)}%）` : ''}`, `输出 ${fmtTokens(u.output)}`]
  if (u.reasoning) parts.push(`其中思考 ${fmtTokens(u.reasoning)}`)
  if (u.priced) parts.push(`${fmtUsd(u.cost)} ≈ ${fmtCny(u.cost, rate)}`)
  else parts.push('未定价')
  if (u.calls > 1) parts.push(`${u.calls} 次调用`)
  if (u.estimated) parts.push('估算')
  if (u.peak) parts.push('高峰价')
  return parts.join(' · ')
}
