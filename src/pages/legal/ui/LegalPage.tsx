import { useTranslation } from 'react-i18next'

import { CONSENT_PATH, PRIVACY_PATH, RENTAL_EMAIL } from '@/shared/config'
import { useDocumentMeta } from '@/shared/lib/document-meta'
import { Divider } from '@/shared/ui/divider'
import { Section, SectionHead, Wrap } from '@/shared/ui/layout'
import { Link } from '@/shared/ui/link'
import { Note } from '@/shared/ui/note'
import { Typography } from '@/shared/ui/typography'
import { useSiteChrome } from '@/widgets/site-chrome'
import { SiteFooter } from '@/widgets/site-footer'
import { SiteHeader } from '@/widgets/site-header'

import styles from './LegalPage.module.css'

export type TLegalDoc = 'privacy' | 'consent'

interface ILegalSection {
  title: string
  items?: string[]
  paragraphs?: string[]
}

const DOC_PATH: Record<TLegalDoc, string> = {
  privacy: PRIVACY_PATH,
  consent: CONSENT_PATH,
}

const DOCS: TLegalDoc[] = ['privacy', 'consent']

export interface ILegalPageProps {
  doc: TLegalDoc
}

/** One column of document text: privacy policy or consent. Texts live in locales (legal.*). */
const LegalPage = (props: ILegalPageProps) => {
  const { doc } = props
  const { t } = useTranslation()
  const chrome = useSiteChrome()

  useDocumentMeta({
    title: t(`legal.${doc}.metaTitle`),
    description: t(`legal.${doc}.metaDescription`),
    canonicalPath: DOC_PATH[doc],
  })

  const sections = t(`legal.${doc}.sections`, {
    returnObjects: true,
  }) as ILegalSection[]

  return (
    <div className={styles.page}>
      <SiteHeader
        brand={chrome.brand}
        brandHref={chrome.brandHref}
        navItems={chrome.navItems}
        navAriaLabel={chrome.navAriaLabel}
        locale={chrome.locale}
        locales={chrome.locales}
        onLocaleChange={chrome.onLocaleChange}
        localeAriaLabel={chrome.localeAriaLabel}
        theme={chrome.theme}
        onThemeToggle={chrome.onThemeToggle}
        themeLabel={chrome.themeLabel}
        themeAriaLabel={chrome.themeAriaLabel}
      />

      <main className={styles.main}>
        <Section>
          <Wrap>
            <article>
              <SectionHead className={styles.head}>
                <Typography as="h1" variant="h2" className={styles.title}>
                  {t(`legal.${doc}.title`)}
                </Typography>
                <p>{t(`legal.${doc}.lead`)}</p>
              </SectionHead>

              <Note
                tone="sky"
                icon="info"
                heading={t('legal.common.studyTitle')}
              >
                {t('legal.common.studyBody')}
              </Note>

              <Divider className={styles.blockDivider} />

              {Array.isArray(sections) ? (
                <div className={styles.blocks}>
                  {sections.map((section) => (
                    <section key={section.title}>
                      <Typography
                        as="h2"
                        variant="h3"
                        className={styles.blockTitle}
                      >
                        {section.title}
                      </Typography>
                      {section.items?.length ? (
                        <ul className={styles.list}>
                          {section.items.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : null}
                      {section.paragraphs?.map((text) => (
                        <p key={text} className={styles.text}>
                          {text}
                        </p>
                      ))}
                    </section>
                  ))}
                </div>
              ) : null}

              <Divider className={styles.blockDivider} />

              <section>
                <Typography as="h2" variant="h3" className={styles.blockTitle}>
                  {t('legal.common.contactTitle')}
                </Typography>
                <p className={styles.text}>
                  {t('legal.common.contactBody')}{' '}
                  <Link href={`mailto:${RENTAL_EMAIL}`}>{RENTAL_EMAIL}</Link>
                </p>
              </section>

              <Divider className={styles.blockDivider} />

              <nav aria-labelledby={`legal-see-also-${doc}`}>
                <Typography
                  as="h2"
                  variant="h3"
                  className={styles.blockTitle}
                  id={`legal-see-also-${doc}`}
                >
                  {t('legal.common.seeAlso')}
                </Typography>
                <ul className={styles.list}>
                  {DOCS.filter((other) => other !== doc).map((other) => (
                    <li key={other}>
                      <Link to={DOC_PATH[other]}>
                        {t(`legal.${other}.title`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </article>
          </Wrap>
        </Section>
      </main>

      <SiteFooter
        brand={chrome.brand}
        brandHref={chrome.brandHref}
        locale={chrome.locale}
        locales={chrome.locales}
        onLocaleChange={chrome.onLocaleChange}
        localeAriaLabel={chrome.footerLocaleAriaLabel}
        theme={chrome.theme}
        onThemeToggle={chrome.onThemeToggle}
        themeLabel={chrome.themeLabel}
        themeAriaLabel={chrome.themeAriaLabel}
        phone={chrome.rentalPhone}
        phoneHref={chrome.rentalPhoneHref}
        email={chrome.rentalEmail}
        emailHref={chrome.rentalEmailHref}
        copy={chrome.footerCopy}
      />
    </div>
  )
}

export const PrivacyPage = () => <LegalPage doc="privacy" />
export const ConsentPage = () => <LegalPage doc="consent" />

export default LegalPage
