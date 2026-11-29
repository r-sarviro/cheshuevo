type TTokenGetter = () => string | null
type TUnauthorizedHandler = (code: string) => void
type TSessionEndedHandler = () => void

let customerTokenGetter: TTokenGetter | null = null
let unauthorizedHandler: TUnauthorizedHandler | null = null
let sessionEndedHandler: TSessionEndedHandler | null = null

/** Register how the HTTP client reads the cabinet Bearer token (from app/entities). */
export function registerCustomerTokenGetter(getter: TTokenGetter) {
  customerTokenGetter = getter
}

/** Register reaction to 401 on customer routes (clear session / redirect). */
export function registerUnauthorizedHandler(handler: TUnauthorizedHandler) {
  unauthorizedHandler = handler
}

/** Register post-sign-out client cleanup (cache, draft) from the app layer. */
export function registerSessionEndedHandler(handler: TSessionEndedHandler) {
  sessionEndedHandler = handler
}

export function readCustomerToken(): string | null {
  return customerTokenGetter?.() ?? null
}

export function notifyUnauthorized(code: string) {
  unauthorizedHandler?.(code)
}

/** Invoked at the end of every local sign-out (explicit, 401, or expiry). */
export function notifySessionEnded() {
  sessionEndedHandler?.()
}
