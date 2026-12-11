import { useQuery } from '@tanstack/react-query'

import { fetchAdvice } from '../services/api'
import { mapAdviceResponse } from '../utils/response-mapper'

export const ADVICE_QUERY_KEY = ['advice'] as const

export function useAdvice() {
  return useQuery({
    queryKey: ADVICE_QUERY_KEY,
    queryFn: async () => mapAdviceResponse(await fetchAdvice()),
  })
}
