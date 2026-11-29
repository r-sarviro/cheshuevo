import { useMutation, useQueryClient } from '@tanstack/react-query'

import {
  customerQueryKeys,
  updateCustomerMe,
  useCabinetSessionStore,
} from '@/entities/customer'

export interface IUpdateProfilePayload {
  name: string
  phone: string
}

/** PATCH /api/v1/customer/me: saves name and phone, then mirrors them in the session. */
export function useUpdateProfileMutation() {
  const queryClient = useQueryClient()
  const setProfile = useCabinetSessionStore((s) => s.setProfile)

  return useMutation({
    mutationFn: (payload: IUpdateProfilePayload) => updateCustomerMe(payload),
    onSuccess: (result) => {
      setProfile({
        email: result.email,
        name: result.name,
        phone: result.phone,
      })
      queryClient.setQueryData(customerQueryKeys.me(), result)
    },
  })
}
