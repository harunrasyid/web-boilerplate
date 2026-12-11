import { ADVICE_BASE_URL, ADVICE_PATH } from '../constants/endpoint'
import type { AdviceResponse } from '../types/advice'

export const fetchAdvice = async (): Promise<AdviceResponse> => {
  const response = await fetch(`${ADVICE_BASE_URL}${ADVICE_PATH}`)

  if (!response.ok) {
    throw new Error(`Failed to fetch advice: ${response.status}`)
  }

  return response.json() as Promise<AdviceResponse>
}
