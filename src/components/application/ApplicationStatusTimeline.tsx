import { APPLICATION_STATUS_LABELS, APPLICATION_STATUS_ORDER } from '../../utils/constants'

interface ApplicationStatusTimelineProps {
  status: string
  rejectedAtStage?: string
}

type TimelineStep = (typeof APPLICATION_STATUS_ORDER)[number]

function stepIndex(step: string): number {
  return (APPLICATION_STATUS_ORDER as readonly string[]).indexOf(step)
}

export function ApplicationStatusTimeline({ status, rejectedAtStage }: ApplicationStatusTimelineProps) {
  const isRejected = status === 'rejected' || status === 'rejected_after_interview'
  const activeIdx = isRejected
    ? stepIndex(rejectedAtStage || 'under_review')
    : stepIndex(status)

  return (
    <ol className="application-status-timeline space-y-2">
      {(APPLICATION_STATUS_ORDER as readonly TimelineStep[]).map((step, idx) => {
        const done = !isRejected ? idx <= activeIdx : idx < activeIdx
        const current = !isRejected && step === status
        const label = APPLICATION_STATUS_LABELS[step] ?? step
        return (
          <li
            key={step}
            className={`flex items-center gap-2 text-sm ${done ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'} ${current ? 'font-semibold' : ''}`}
          >
            <span
              className={`inline-flex h-2.5 w-2.5 shrink-0 rounded-full ${done ? 'bg-[var(--color-primary)]' : 'bg-slate-200'}`}
            />
            {label}
          </li>
        )
      })}
      {isRejected && (
        <li className="flex items-center gap-2 text-sm font-semibold text-red-600">
          <span className="inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-red-500" />
          {APPLICATION_STATUS_LABELS.rejected}
          {rejectedAtStage && (
            <span className="font-normal text-[var(--color-text-muted)]">
              ({APPLICATION_STATUS_LABELS[rejectedAtStage] ?? rejectedAtStage})
            </span>
          )}
        </li>
      )}
    </ol>
  )
}
