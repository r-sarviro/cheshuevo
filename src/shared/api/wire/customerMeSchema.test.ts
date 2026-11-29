import { describe, expect, it } from 'vitest'

import { parseWire } from './parseWire'
import { customerMeSchema } from './schemas'

describe('customerMeSchema', () => {
  it('parses profile with nullable phone', () => {
    expect(
      parseWire(customerMeSchema, {
        customer: {
          name: 'Анна',
          email: 'anna@example.com',
          phone: null,
        },
      }),
    ).toEqual({
      customer: {
        name: 'Анна',
        email: 'anna@example.com',
        phone: null,
      },
    })

    expect(
      parseWire(customerMeSchema, {
        customer: {
          name: null,
          email: 'anna@example.com',
          phone: '+7 900 123-45-67',
        },
      }).customer.phone,
    ).toBe('+7 900 123-45-67')
  })

  it('rejects payload without phone', () => {
    expect(() =>
      parseWire(customerMeSchema, {
        customer: { name: 'Анна', email: 'anna@example.com' },
      }),
    ).toThrow()
  })
})
