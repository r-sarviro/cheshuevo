import { describe, expect, it } from 'vitest'

import { normalizeProfilePhone, profileFormSchema } from './profileFormSchema'

describe('normalizeProfilePhone', () => {
  it('returns empty string for blank input', () => {
    expect(normalizeProfilePhone('')).toBe('')
    expect(normalizeProfilePhone('   ')).toBe('')
  })

  it('formats 11-digit numbers starting with 7 or 8', () => {
    expect(normalizeProfilePhone('89001234567')).toBe('+7 900 123-45-67')
    expect(normalizeProfilePhone('+7 (900) 123-45-67')).toBe('+7 900 123-45-67')
  })

  it('rejects wrong length or prefix', () => {
    expect(normalizeProfilePhone('+7 900 123-45-6')).toBeNull()
    expect(normalizeProfilePhone('99001234567')).toBeNull()
  })
})

describe('profileFormSchema', () => {
  it('accepts valid name and optional phone', () => {
    expect(
      profileFormSchema.parse({
        name: '  Anna ',
        phone: '8 (900) 123-45-67',
      }),
    ).toEqual({ name: 'Anna', phone: '+7 900 123-45-67' })

    expect(profileFormSchema.parse({ name: 'Anna', phone: '' })).toEqual({
      name: 'Anna',
      phone: '',
    })
  })

  it('rejects empty or long name with i18n keys', () => {
    const empty = profileFormSchema.safeParse({ name: '   ', phone: '' })
    expect(empty.success).toBe(false)
    if (!empty.success) {
      expect(empty.error.issues[0]?.message).toBe('cabinet.nameRequired')
    }

    const long = profileFormSchema.safeParse({
      name: 'a'.repeat(51),
      phone: '',
    })
    expect(long.success).toBe(false)
    if (!long.success) {
      expect(long.error.issues[0]?.message).toBe('cabinet.nameTooLong')
    }
  })

  it('rejects invalid phone with i18n key', () => {
    const result = profileFormSchema.safeParse({
      name: 'Anna',
      phone: '123',
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('cabinet.phoneError')
    }
  })
})
