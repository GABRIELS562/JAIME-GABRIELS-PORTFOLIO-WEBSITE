import { content } from '../content'
import { SHORT_HASH, type SealedEntry } from './hash'

const clock = (iso: string): string => new Date(iso).toLocaleTimeString('en-GB')

/**
 * The same records as a table, with each one's link to the last.
 * On phones the row is laid out on two lines, which would drop the table
 * semantics in some browsers, so the roles are written out.
 */
export function Ledger({ records }: { records: readonly SealedEntry[] }) {
  const { columns, ledgerLabel, stages, stopped } = content.chain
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
        {records.map(({ time, stage, result, prev, hash }) => (
          <tr key={stage} role="row">
            <td role="cell" className="cell-time">{clock(time)}</td>
            <td role="cell" className="cell-stage">{stage === 'stopped' ? stopped : stages[stage]}</td>
            <td role="cell" className="cell-result">{result}</td>
            <td role="cell" className="cell-prev">{prev.slice(0, SHORT_HASH)}</td>
            <td role="cell" className="cell-hash">{hash.slice(0, SHORT_HASH)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
