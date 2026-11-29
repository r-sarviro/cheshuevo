import { act, renderHook } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { useFlightHint } from './useFlightHint'

type TMediaQueryListStub = {
  matches: boolean
  media: string
  addEventListener: ReturnType<typeof vi.fn>
  removeEventListener: ReturnType<typeof vi.fn>
}

function stubMatchMedia(matches: boolean): TMediaQueryListStub {
  const listeners = new Set<(event: MediaQueryListEvent) => void>()
  const mql: TMediaQueryListStub = {
    matches,
    media: '(hover: none) and (pointer: coarse)',
    addEventListener: vi.fn(
      (_type: string, listener: (event: MediaQueryListEvent) => void) => {
        listeners.add(listener)
      },
    ),
    removeEventListener: vi.fn(
      (_type: string, listener: (event: MediaQueryListEvent) => void) => {
        listeners.delete(listener)
      },
    ),
  }
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => mql),
  )
  return mql
}

describe('useFlightHint', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns touch hint on coarse pointers', () => {
    stubMatchMedia(true)
    const { result } = renderHook(() => useFlightHint())
    expect(result.current).toBe('Тапните по экрану, чтобы взлететь')
  })

  it('returns keys hint on non-touch pointers', () => {
    stubMatchMedia(false)
    const { result } = renderHook(() => useFlightHint())
    expect(result.current).toBe(
      'Пробел, Enter, стрелка вверх или клик — взлететь',
    )
  })

  it('updates when matchMedia changes', () => {
    const mql = stubMatchMedia(false)
    const { result } = renderHook(() => useFlightHint())
    expect(result.current).toContain('Пробел')

    act(() => {
      mql.matches = true
      const listener = mql.addEventListener.mock.calls[0]?.[1] as
        ((event: MediaQueryListEvent) => void) | undefined
      listener?.({ matches: true } as MediaQueryListEvent)
    })

    expect(result.current).toBe('Тапните по экрану, чтобы взлететь')
  })
})
