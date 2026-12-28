import { content } from '../content'
import { SHORT_HASH, type SealedEntry } from './hash'

type LedgerProps = {
  records: readonly SealedEntry[]
  checks: readonly boolean[] | null
}

const clock = (iso: string): string => new Date(iso).toLocaleTimeString('en-GB')

function Check({ isValid }: { isValid: boolean }) {
  const { valid, broken } = content.chain.checks
  return (
    <span className={isValid ? 'text-ok-text' : 'text-error-text'}>
      <svg viewBox="0 0 12 12" className="inline size-3" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d={isValid ? 'M1.5 6.5l3 3 6-7' : 'M2 2l8 8M10 2l-8 8'} />
      </svg>
      <span className="sr-only">{isValid ? valid : broken}</span>
    </span>
  )
}

/**
 * A real table. On phones CSS lays each row out on two lines, which would drop
 * the table semantics in some browsers, so the roles are written out.
 */
export function Ledger({ records, checks }: LedgerProps) {
  const { columns, ledgerLabel, stages, rollback } = content.chain
  return (
    <table role="table" aria-label={ledgerLabel} className="ledger">
      <thead role="rowgroup">
        <tr role="row">
          {Object.entries(columns).map(([key, label]) => (
            <th key={key} role="columnheader" scope="col">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {records.map(({ time, stage, result, prev, hash }, index) => (
          <tr key={stage} role="row" data-valid={checks?.[index]}>
            <td role="cell" className="cell-time">{clock(time)}</td>
            <td role="cell" className="cell-stage">{stage === 'rollback' ? rollback : stages[stage]}</td>
            <td role="cell" className="cell-result">{result}</td>
            <td role="cell" className="cell-prev">
              {prev.slice(0, SHORT_HASH)}
              {index > 0 && (
                <svg className="link" viewBox="0 0 24 44" aria-hidden="true">
                  <path d="M20 10V38H4" />
                </svg>
              )}
            </td>
            <td role="cell" className="cell-hash">
              {hash.slice(0, SHORT_HASH)} {checks && <Check isValid={checks[index] ?? false} />}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
