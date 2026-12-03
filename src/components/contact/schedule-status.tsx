import { copy } from '@/lib/copy'
import { formatSchedule, type StreamSchedule } from '@/lib/stream-schedule'

interface ScheduleStatusProps {
  readonly schedule: StreamSchedule
}

const TEXT_CLASS = 'mt-4 text-base leading-relaxed'

export function ScheduleStatus({ schedule }: ScheduleStatusProps): React.JSX.Element {
  if (schedule.paused) {
    return <p className={TEXT_CLASS}>{copy.contact.schedulePaused}</p>
  }
  return (
    <>
      <p className={TEXT_CLASS}>{copy.contact.scheduleIntro}</p>
      <ul
        aria-label={copy.contact.scheduleHeading}
        className="mt-4 flex list-disc flex-col gap-2 pl-6 text-base leading-relaxed"
      >
        {formatSchedule(schedule).map((time) => (
          <li key={time}>{time}</li>
        ))}
      </ul>
    </>
  )
}
