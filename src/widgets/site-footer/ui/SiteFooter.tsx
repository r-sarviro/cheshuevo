import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from 'react-router-dom'

import { InstallAppButton } from '@/features/install-app'
import { CONSENT_PATH, PRIVACY_PATH } from '@/shared/config'
import { Brand } from '@/shared/ui/brand'
import { Button } from '@/shared/ui/button'
import { Icon } from '@/shared/ui/icon'
import { Link } from '@/shared/ui/link'
import { Wrap } from '@/shared/ui/layout'
import { Segment, SegmentItem } from '@/shared/ui/segment'

import styles from './SiteFooter.module.css'

export interface ISiteFooterProps {
  brand: ReactNode
  brandHref?: string
  locale?: string
  locales?: Array<{ code: string; label: ReactNode }>
  onLocaleChange?: (code: string) => void
  localeAriaLabel?: string
  theme?: 'day' | 'night'
  onThemeToggle?: () => void
  themeLabel?: ReactNode
  themeAriaLabel?: string
  phone?: string
  phoneHref?: string
  email?: string
  emailHref?: string
  copy?: ReactNode
  className?: string
}

/** Landing footer: brand row, then contacts + documents + ©. */
const SiteFooter = (props: ISiteFooterProps) => {
  const {
    brand,
    brandHref = '/',
    locale,
    locales = [],
    onLocaleChange,
    localeAriaLabel,
    theme,
    onThemeToggle,
    themeLabel,
    themeAriaLabel,
    phone,
    phoneHref,
    email,
    emailHref,
    copy,
    className,
  } = props

  const { t } = useTranslation()
  const { pathname } = useLocation()
  const docs = [
    { to: PRIVACY_PATH, label: t('legal.footer.privacy') },
    { to: CONSENT_PATH, label: t('legal.footer.consent') },
  ]

  const rootClass = [styles.root, className].filter(Boolean).join(' ')
  const night = theme === 'night'
  const localeIndex = locales.findIndex((item) => item.code === locale)
  const nextLocale =
    locales.length > 0
      ? locales[(localeIndex >= 0 ? localeIndex + 1 : 0) % locales.length]
      : undefined

  return (
    <footer className={rootClass}>
      <Wrap>
        <div className={styles.row}>
          <Brand to={brandHref}>{brand}</Brand>
          <div className={styles.actions}>
            <InstallAppButton />
            {locales.length > 0 && onLocaleChange && localeAriaLabel ? (
              <>
                {nextLocale ? (
                  <Button
                    className={styles.localeButton}
                    variant="ghost"
                    size="sm"
                    type="button"
                    aria-label={localeAriaLabel}
                    onClick={() => onLocaleChange(nextLocale.code)}
                  >
                    {nextLocale.label}
                  </Button>
                ) : null}
                <Segment
                  className={styles.localeSegment}
                  aria-label={localeAriaLabel}
                >
                  {locales.map((item) => (
                    <SegmentItem
                      key={item.code}
                      pressed={locale === item.code}
                      onClick={() => onLocaleChange(item.code)}
                    >
                      {item.label}
                    </SegmentItem>
                  ))}
                </Segment>
              </>
            ) : null}
            {onThemeToggle ? (
              <Button
                className={styles.theme}
                variant="ghost"
                size="sm"
                type="button"
                aria-label={themeAriaLabel}
                aria-pressed={night}
                onClick={onThemeToggle}
              >
                <Icon name={night ? 'sun' : 'moon'} />
                {themeLabel ? (
                  <span className={styles.themeText}>{themeLabel}</span>
                ) : null}
              </Button>
            ) : null}
          </div>
        </div>

        <div className={styles.bar}>
          <div className={styles.line}>
            {phone && phoneHref ? <Link href={phoneHref}>{phone}</Link> : null}
            {phone && email ? (
              <span className={styles.sep} aria-hidden="true">
                ·
              </span>
            ) : null}
            {email && emailHref ? <Link href={emailHref}>{email}</Link> : null}
            {phone || email ? (
              <span className={styles.docSep} aria-hidden="true">
                ·
              </span>
            ) : null}
            <nav aria-label={t('legal.footer.nav')}>
              <ul className={styles.docsList}>
                {docs.map((doc, index) => (
                  <li key={doc.to}>
                    {index > 0 ? (
                      <span className={styles.docSep} aria-hidden="true">
                        ·
                      </span>
                    ) : null}
                    <Link
                      to={doc.to}
                      aria-current={pathname === doc.to ? 'page' : undefined}
                    >
                      {doc.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          {copy ? <p className={styles.copy}>{copy}</p> : null}
        </div>
      </Wrap>
    </footer>
  )
}

export default SiteFooter
