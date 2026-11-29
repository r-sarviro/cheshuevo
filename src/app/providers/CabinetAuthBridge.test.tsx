import { render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useCabinetSessionStore } from '@/entities/customer'
import { queryClient } from '@/shared/api'
import { useBookingDraftStore } from '@/widgets/booking-wizard'

import { bindCabinetClientCleanup } from './bindCabinetClientCleanup'
import CabinetAuthBridge from './CabinetAuthBridge'

describe('CabinetAuthBridge', () => {
  beforeEach(() => {
    bindCabinetClientCleanup()
    window.localStorage.clear()
    queryClient.clear()
    useBookingDraftStore.getState().clearSession()
    useCabinetSessionStore.getState().signOut()
  })

  afterEach(() => {
    bindCabinetClientCleanup()
    vi.restoreAllMocks()
  })

  it('clears query cache and booking draft when session ends', () => {
    render(
      <CabinetAuthBridge>
        <div />
      </CabinetAuthBridge>,
    )

    useBookingDraftStore.getState().resetForDragon(2, {
      startDate: '2026-11-25',
      startTime: '13:00',
      endDate: '2026-11-25',
      endTime: '15:00',
    })
    useBookingDraftStore.getState().setContacts({
      name: 'Тест',
      email: 'test@example.com',
    })
    useBookingDraftStore.getState().setVerificationToken('tok')

    const clearSpy = vi.spyOn(queryClient, 'clear')

    useCabinetSessionStore.getState().signIn({
      token: 'abc',
      tokenType: 'Bearer',
      expiresAt: new Date(Date.now() + 60_000).toISOString(),
      email: 'test@example.com',
      name: 'Тест',
    })
    useCabinetSessionStore.getState().signOut()

    expect(clearSpy).toHaveBeenCalled()
    expect(useBookingDraftStore.getState().contacts).toBeNull()
    expect(useBookingDraftStore.getState().verificationToken).toBeNull()
  })

  it('checks session expiry when the tab becomes visible', () => {
    render(
      <CabinetAuthBridge>
        <div />
      </CabinetAuthBridge>,
    )

    useCabinetSessionStore.getState().signIn({
      token: 'abc',
      tokenType: 'Bearer',
      expiresAt: new Date(Date.now() - 1_000).toISOString(),
    })

    Object.defineProperty(document, 'visibilityState', {
      configurable: true,
      get: () => 'visible',
    })
    document.dispatchEvent(new Event('visibilitychange'))

    expect(useCabinetSessionStore.getState().token).toBeNull()
  })
})
