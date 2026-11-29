import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'

import {
  logoutCustomer,
  useCabinetSessionStore,
  useCustomerMeQuery,
} from '@/entities/customer'
import { useUpdateProfileMutation } from '@/features/update-profile'
import { CABINET_LOGIN_PATH } from '@/shared/config'
import { useDocumentMeta } from '@/shared/lib/document-meta'
import { Note } from '@/shared/ui/note'
import { ProfileForm, type TProfileFormValues } from '@/widgets/profile-form'

/** Cabinet profile editor with save flash and logout. */
const CabinetProfilePage = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const email = useCabinetSessionStore((s) => s.email) ?? ''
  const sessionName = useCabinetSessionStore((s) => s.name)
  const sessionPhone = useCabinetSessionStore((s) => s.phone)
  const meQuery = useCustomerMeQuery()
  const name = meQuery.data ? meQuery.data.name : sessionName
  const phone = meQuery.data ? (meQuery.data.phone ?? '') : (sessionPhone ?? '')
  const signOut = useCabinetSessionStore((s) => s.signOut)
  const updateProfile = useUpdateProfileMutation()
  const [alert, setAlert] = useState<ReactNode>(null)

  useDocumentMeta({
    title: t('seo.cabinet.profile.title'),
    description: t('seo.cabinet.profile.description'),
    noIndex: true,
  })

  const onSubmit = async (values: TProfileFormValues) => {
    setAlert(null)
    try {
      await updateProfile.mutateAsync({
        name: values.name,
        phone: values.phone,
      })
      setAlert(
        <Note tone="jade" icon="check">
          {t('cabinet.saveSuccess')}
        </Note>,
      )
    } catch {
      setAlert(
        <Note tone="peach" icon="cross" alert>
          {t('cabinet.saveFailed')}
        </Note>,
      )
    }
  }

  const onLogout = async () => {
    try {
      await logoutCustomer()
    } catch {
      // Clear local session anyway.
    }
    signOut()
    void navigate(CABINET_LOGIN_PATH, {
      replace: true,
      state: { flash: 'loggedOut' },
    })
  }

  return (
    <ProfileForm
      key={meQuery.dataUpdatedAt}
      email={meQuery.data?.email ?? email}
      defaultValues={{
        name: name ?? '',
        phone: phone ?? '',
      }}
      onSubmit={onSubmit}
      loading={updateProfile.isPending}
      alert={alert}
      onLogout={() => {
        void onLogout()
      }}
    />
  )
}

export default CabinetProfilePage
