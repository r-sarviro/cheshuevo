import { z } from 'zod'

/** Digits-only RU phone → display form, empty → "", invalid → null. */
export function normalizeProfilePhone(value: string): string | null {
  const digits = value.replace(/\D/g, '')
  if (!digits) return ''
  if (digits.length !== 11 || !/^[78]/.test(digits)) return null
  return `+7 ${digits.slice(1, 4)} ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`
}

/** Cabinet profile editor: required name, optional phone. */
export const profileFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: 'cabinet.nameRequired' })
    .max(50, { error: 'cabinet.nameTooLong' }),
  phone: z.string().transform((value, ctx) => {
    const normalized = normalizeProfilePhone(value)
    if (normalized === null) {
      ctx.addIssue({ code: 'custom', message: 'cabinet.phoneError' })
      return z.NEVER
    }
    return normalized
  }),
})

export type TProfileFormValues = z.infer<typeof profileFormSchema>
