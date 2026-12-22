/**
 * The Twitch stream schedule: one typed source for every page that shows it
 * (#70). The slots are the last published times; the Twitch panel they came
 * from is gone, so confirm them with the owner before setting `paused` to
 * false. `paused` hides the schedule on /contact and shows the paused sentence
 * there, on /yak2peak and on home; it is true while yak2peak and the folk
 * streams are on pause (owner ruling, 2026-12). Pure module, safe for client
 * and server.
 */
import { copy } from '@/lib/copy'

export type Weekday =
  'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'

export interface StreamSlot {
  readonly days: readonly Weekday[]
  readonly start: string
  readonly end: string
  readonly occasional: boolean
}

export interface StreamSchedule {
  readonly paused: boolean
  readonly timezone: string
  readonly slots: readonly StreamSlot[]
}

export const STREAM_SCHEDULE: StreamSchedule = {
  paused: true,
  timezone: 'EST',
  slots: [
    { days: ['Monday'], start: '8:00PM', end: '10:00PM', occasional: false },
    { days: ['Wednesday'], start: '8:00PM', end: '10:00PM', occasional: false },
    { days: ['Saturday'], start: '2:00PM', end: '5:00PM', occasional: false },
    { days: ['Tuesday', 'Friday'], start: '8:00PM', end: '10:00PM', occasional: true },
  ],
}

const DAY_SEPARATOR = '/'
const RANGE_SEPARATOR = '–'

export function formatSlot(slot: StreamSlot, timezone: string): string {
  const when = `${slot.days.join(DAY_SEPARATOR)} ${slot.start}${RANGE_SEPARATOR}${slot.end} ${timezone}`
  return slot.occasional ? `${copy.contact.scheduleOccasionalPrefix} ${when}` : when
}

export function formatSchedule(schedule: StreamSchedule): readonly string[] {
  return schedule.slots.map((slot) => formatSlot(slot, schedule.timezone))
}
