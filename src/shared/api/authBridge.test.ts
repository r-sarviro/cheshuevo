import { afterEach, describe, expect, it, vi } from 'vitest'

import { notifySessionEnded, registerSessionEndedHandler } from './authBridge'

describe('authBridge session ended', () => {
  afterEach(() => {
    registerSessionEndedHandler(() => undefined)
  })

  it('invokes the registered session-ended handler', () => {
    const onEnded = vi.fn()
    registerSessionEndedHandler(onEnded)
    notifySessionEnded()
    expect(onEnded).toHaveBeenCalledTimes(1)
  })
})
