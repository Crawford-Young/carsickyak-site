import { describe, expect, it } from 'vitest'

import { STREAM_SCHEDULE, formatSlot, formatSchedule } from '@/lib/stream-schedule'

describe('stream-schedule', () => {
  it('is paused: yak2peak and the folk streams are on hold', () => {
    expect(STREAM_SCHEDULE.paused).toBe(true)
  })

  it('formats the Twitch panel schedule, occasional extras last', () => {
    expect(formatSchedule(STREAM_SCHEDULE)).toEqual([
      'Monday 8:00PM–10:00PM EST',
      'Wednesday 8:00PM–10:00PM EST',
      'Saturday 2:00PM–5:00PM EST',
      'Occasional Tuesday/Friday 8:00PM–10:00PM EST',
    ])
  })

  it('formats a single regular slot in the given timezone', () => {
    expect(
      formatSlot({ days: ['Sunday'], start: '1:00PM', end: '3:00PM', occasional: false }, 'PST'),
    ).toBe('Sunday 1:00PM–3:00PM PST')
  })
})
