import type { Advice, AdviceResponse } from '../types/advice'

/**
 * Maps the Advice Slip API payload to the page model.
 * Uses optional chaining so a missing `slip` cannot throw during mapping.
 * Invalid payloads throw so React Query treats them as query errors.
 */
export const mapAdviceResponse = (
  response: AdviceResponse | undefined
): Advice => {
  const advice = response?.slip?.advice
  const id = response?.slip?.id

  if (typeof advice !== 'string' || typeof id !== 'number') {
    throw new Error('Invalid advice response')
  }

  return { advice, id }
}
