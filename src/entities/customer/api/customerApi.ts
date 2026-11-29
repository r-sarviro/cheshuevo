import {
  apiRequest,
  customerMeSchema,
  parseWire,
  type TUpdateCustomerProfileRequest,
} from '@/shared/api'

import type { ICustomerProfile } from '../model/types'

function mapCustomerMe(raw: unknown): ICustomerProfile {
  const wire = parseWire(customerMeSchema, raw)
  return {
    email: wire.customer.email,
    name: wire.customer.name,
    phone: wire.customer.phone,
  }
}

/** GET /api/v1/customer/me */
export async function getCustomerMe(
  signal?: AbortSignal,
): Promise<ICustomerProfile> {
  const raw = await apiRequest<unknown>('/customer/me', {
    auth: 'customer',
    signal,
  })
  return mapCustomerMe(raw)
}

/** PATCH /api/v1/customer/me — name and phone; empty phone clears it. */
export async function updateCustomerMe(
  payload: TUpdateCustomerProfileRequest,
  signal?: AbortSignal,
): Promise<ICustomerProfile> {
  const raw = await apiRequest<unknown>('/customer/me', {
    method: 'PATCH',
    auth: 'customer',
    body: payload,
    signal,
  })
  return mapCustomerMe(raw)
}

/** POST /api/v1/customer/logout → 204 */
export async function logoutCustomer(signal?: AbortSignal): Promise<void> {
  await apiRequest<null>('/customer/logout', {
    method: 'POST',
    auth: 'customer',
    signal,
  })
}
