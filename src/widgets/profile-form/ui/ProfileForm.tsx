import { zodResolver } from '@hookform/resolvers/zod'
import { useId, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Button, ButtonText } from '@/shared/ui/button'
import { Field, Input } from '@/shared/ui/field'
import { Icon } from '@/shared/ui/icon'
import { ReadonlyField } from '@/shared/ui/readonly-field'
import { Typography } from '@/shared/ui/typography'

import {
  profileFormSchema,
  type TProfileFormValues,
} from '../model/profileFormSchema'

import styles from './ProfileForm.module.css'

export type { TProfileFormValues }

export interface IProfileFormProps {
  email: string
  defaultValues: TProfileFormValues
  onSubmit: (values: TProfileFormValues) => void | Promise<void>
  onLogout?: () => void
  loading?: boolean
  disabled?: boolean
  alert?: ReactNode
  title?: ReactNode
  className?: string
}

/** Cabinet profile editor: name, optional phone, locked email. */
const ProfileForm = (props: IProfileFormProps) => {
  const {
    email,
    defaultValues,
    onSubmit,
    onLogout,
    loading = false,
    disabled = false,
    alert,
    title,
    className,
  } = props
  const { t } = useTranslation()
  const nameId = useId()
  const phoneId = useId()
  const nameErrId = `${nameId}-err`
  const phoneErrId = `${phoneId}-err`
  const phoneHintId = `${phoneId}-hint`
  const emailHintId = useId()

  const { register, handleSubmit, formState } = useForm<TProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues,
    mode: 'onSubmit',
  })

  const rootClass = [styles.root, className].filter(Boolean).join(' ')

  const nameError = formState.errors.name?.message
    ? t(formState.errors.name.message)
    : undefined
  const phoneError = formState.errors.phone?.message
    ? t(formState.errors.phone.message)
    : undefined

  return (
    <div className={rootClass}>
      <Typography variant="h1" tabIndex={-1}>
        {title ?? t('cabinet.profileTitle')}
      </Typography>
      <form
        className={styles.form}
        noValidate
        onSubmit={handleSubmit((values) => {
          void onSubmit(values)
        })}
      >
        {alert}
        <Field
          label={t('cabinet.nameLabel')}
          htmlFor={nameId}
          error={nameError}
          errorId={nameErrId}
        >
          <Input
            id={nameId}
            autoComplete="name"
            maxLength={60}
            aria-invalid={nameError ? true : undefined}
            aria-describedby={nameError ? nameErrId : undefined}
            disabled={disabled || loading}
            {...register('name')}
          />
        </Field>
        <Field
          label={t('cabinet.phoneLabel')}
          htmlFor={phoneId}
          hint={t('cabinet.phoneHint')}
          hintId={phoneHintId}
          error={phoneError}
          errorId={phoneErrId}
        >
          <Input
            id={phoneId}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            aria-invalid={phoneError ? true : undefined}
            aria-describedby={
              [phoneHintId, phoneError ? phoneErrId : null]
                .filter(Boolean)
                .join(' ') || undefined
            }
            disabled={disabled || loading}
            {...register('phone')}
          />
        </Field>
        <Field
          label={t('cabinet.emailLabel')}
          hint={t('cabinet.emailHint')}
          hintId={emailHintId}
        >
          <ReadonlyField>{email}</ReadonlyField>
        </Field>
        <div className={styles.actions}>
          <Button
            type="submit"
            loading={loading}
            disabled={disabled || loading}
          >
            {t('cabinet.save')}
          </Button>
          <ButtonText type="button" onClick={onLogout} disabled={loading}>
            <Icon name="exit" />
            {t('cabinet.logout')}
          </ButtonText>
        </div>
      </form>
    </div>
  )
}

export default ProfileForm
