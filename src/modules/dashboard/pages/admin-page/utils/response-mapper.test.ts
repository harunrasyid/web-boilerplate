import { describe, expect, it } from 'vitest'

import { mapAdviceResponse } from './response-mapper'

describe('mapAdviceResponse', () => {
  it('maps a valid payload', () => {
    expect(
      mapAdviceResponse({
        slip: { id: 7, advice: 'Stay curious' },
      })
    ).toEqual({ id: 7, advice: 'Stay curious' })
  })

  it('throws on undefined without accessing nested properties unsafely', () => {
    expect(() => mapAdviceResponse(undefined)).toThrow(
      'Invalid advice response'
    )
  })

  it('throws when slip is missing', () => {
    expect(() => mapAdviceResponse({} as never)).toThrow(
      'Invalid advice response'
    )
  })

  it('throws when slip is null', () => {
    expect(() => mapAdviceResponse({ slip: null } as never)).toThrow(
      'Invalid advice response'
    )
  })
})
