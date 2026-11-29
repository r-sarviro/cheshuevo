import { queryClient, registerSessionEndedHandler } from '@/shared/api'
import { useBookingDraftStore } from '@/widgets/booking-wizard'

/** Idempotent: query cache + booking draft after every local sign-out. */
export function bindCabinetClientCleanup() {
  registerSessionEndedHandler(() => {
    queryClient.clear()
    useBookingDraftStore.getState().clearSession()
  })
}
