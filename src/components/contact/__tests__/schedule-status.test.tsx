import { render, screen, within } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'

import { ScheduleStatus } from '@/components/contact/schedule-status'
import { STREAM_SCHEDULE, type StreamSchedule } from '@/lib/stream-schedule'

const PAUSED: StreamSchedule = { ...STREAM_SCHEDULE, paused: true }
const RUNNING: StreamSchedule = { ...STREAM_SCHEDULE, paused: false }

describe('ScheduleStatus', () => {
  it('while paused, shows the pause line and hides the schedule', () => {
    render(<ScheduleStatus schedule={PAUSED} />)

    expect(screen.getByText('yak2peak and the folk streams are on pause.')).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
    expect(screen.queryByText('live on twitch:')).not.toBeInTheDocument()
    expect(screen.queryByText(/Monday/)).not.toBeInTheDocument()
  })

  it('when not paused, lists every stream time under the intro and drops the pause line', () => {
    render(<ScheduleStatus schedule={RUNNING} />)

    expect(screen.getByText('live on twitch:')).toBeInTheDocument()
    const list = screen.getByRole('list', { name: 'stream schedule' })
    const items = within(list).getAllByRole('listitem')
    expect(items.map((i) => i.textContent)).toEqual([
      'Monday 8:00PM–10:00PM EST',
      'Wednesday 8:00PM–10:00PM EST',
      'Saturday 2:00PM–5:00PM EST',
      'Occasional Tuesday/Friday 8:00PM–10:00PM EST',
    ])
    expect(screen.queryByText(/on pause/)).not.toBeInTheDocument()
  })

  it('has no accessibility violations in either state', async () => {
    const paused = render(<ScheduleStatus schedule={PAUSED} />)
    expect(await axe(paused.container)).toHaveNoViolations()
    paused.unmount()

    const running = render(<ScheduleStatus schedule={RUNNING} />)
    expect(await axe(running.container)).toHaveNoViolations()
  })
})
