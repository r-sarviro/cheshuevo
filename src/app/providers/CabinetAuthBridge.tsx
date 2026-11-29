import { useEffect, type ReactNode } from 'react'

import { useCabinetSessionStore } from '@/entities/customer'
import {
  registerCustomerTokenGetter,
  registerUnauthorizedHandler,
} from '@/shared/api'

import { bindCabinetClientCleanup } from './bindCabinetClientCleanup'

interface ICabinetAuthBridgeProps {
  children: ReactNode
}

registerCustomerTokenGetter(() => {
  const state = useCabinetSessionStore.getState()
  if (!state.isAuthenticated()) return null
  return state.token
})

bindCabinetClientCleanup()

const SESSION_EXPIRY_POLL_MS = 60_000

/** Wires cabinet session into HTTP client and clears client state on sign-out. */
const CabinetAuthBridge = (props: ICabinetAuthBridgeProps) => {
  const { children } = props

  useEffect(() => {
    registerUnauthorizedHandler(() => {
      useCabinetSessionStore.getState().signOut()
    })
  }, [])

  useEffect(() => {
    const checkExpiry = () => {
      useCabinetSessionStore.getState().isAuthenticated()
    }

    const onVisibility = () => {
      if (document.visibilityState === 'visible') checkExpiry()
    }

    window.addEventListener('focus', checkExpiry)
    document.addEventListener('visibilitychange', onVisibility)
    const intervalId = window.setInterval(checkExpiry, SESSION_EXPIRY_POLL_MS)

    return () => {
      window.removeEventListener('focus', checkExpiry)
      document.removeEventListener('visibilitychange', onVisibility)
      window.clearInterval(intervalId)
    }
  }, [])

  return children
}

export default CabinetAuthBridge
