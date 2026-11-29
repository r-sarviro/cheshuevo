import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { registerSessionEndedHandler } from '@/shared/api'

import { STORAGE_KEY, useCabinetSessionStore } from './sessionStore'

describe('useCabinetSessionStore', () => {
  beforeEach(() => {
    window.localStorage.clear()
    registerSessionEndedHandler(() => undefined)
    useCabinetSessionStore.getState().signOut()
  })

  afterEach(() => {
    registerSessionEndedHandler(() => undefined)
  })

  it('persists token session and reports authenticated', () => {
    const expiresAt = new Date(Date.now() + 60_000).toISOString()
    useCabinetSessionStore.getState().signIn({
      token: 'abc',
      tokenType: 'Bearer',
      expiresAt,
      email: 'anna@example.com',
      name: 'Анна',
    })

    expect(useCabinetSessionStore.getState().isAuthenticated()).toBe(true)
    const raw = window.localStorage.getItem(STORAGE_KEY)
    expect(raw).toContain('"token":"abc"')
  })

  it('rejects expired tokens', () => {
    const expiresAt = new Date(Date.now() - 60_000).toISOString()
    useCabinetSessionStore.getState().signIn({
      token: 'abc',
      tokenType: 'Bearer',
      expiresAt,
      email: 'anna@example.com',
    })

    expect(useCabinetSessionStore.getState().isAuthenticated()).toBe(false)
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull()
  })

  it('notifies session ended on signOut and on expiry', () => {
    const onEnded = vi.fn()
    registerSessionEndedHandler(onEnded)

    const expiresAt = new Date(Date.now() + 60_000).toISOString()
    useCabinetSessionStore.getState().signIn({
      token: 'abc',
      tokenType: 'Bearer',
      expiresAt,
      email: 'anna@example.com',
    })
    useCabinetSessionStore.getState().signOut()
    expect(onEnded).toHaveBeenCalledTimes(1)

    onEnded.mockClear()
    useCabinetSessionStore.getState().signIn({
      token: 'abc',
      tokenType: 'Bearer',
      expiresAt: new Date(Date.now() - 1_000).toISOString(),
    })
    expect(useCabinetSessionStore.getState().isAuthenticated()).toBe(false)
    expect(onEnded).toHaveBeenCalledTimes(1)
  })

  it('persists phone via setProfile', () => {
    const expiresAt = new Date(Date.now() + 60_000).toISOString()
    useCabinetSessionStore.getState().signIn({
      token: 'abc',
      tokenType: 'Bearer',
      expiresAt,
      email: 'anna@example.com',
      name: 'Анна',
    })

    useCabinetSessionStore.getState().setProfile({
      name: 'Анна Петрова',
      phone: '+7 900 123-45-67',
    })

    const state = useCabinetSessionStore.getState()
    expect(state.name).toBe('Анна Петрова')
    expect(state.phone).toBe('+7 900 123-45-67')
    const raw = window.localStorage.getItem(STORAGE_KEY)
    expect(raw).toContain('+7 900 123-45-67')
  })
})
