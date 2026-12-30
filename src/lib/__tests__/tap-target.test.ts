import { describe, expect, it } from 'vitest'

import { narrowLabelClass } from '@/lib/tap-target'

describe('narrowLabelClass', () => {
  it('takes the width a one-letter label gains back out of the layout', () => {
    expect(narrowLabelClass('x')).toBe('-mx-2 pointer-coarse:-mx-4.5')
  })

  it('leaves a longer label alone', () => {
    expect(narrowLabelClass('twitch')).toBe('')
  })
})
