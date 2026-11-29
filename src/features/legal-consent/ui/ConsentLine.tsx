import { useId } from 'react'
import { Trans, useTranslation } from 'react-i18next'

import { CONSENT_PATH, PRIVACY_PATH } from '@/shared/config'
import { Link } from '@/shared/ui/link'
import { Typography } from '@/shared/ui/typography'
import { VisuallyHidden } from '@/shared/ui/visually-hidden'

export interface IConsentLineProps {
  /** The real label of the submit button on this step, e.g. "Получить код". */
  buttonLabel: string
  className?: string
}

/**
 * Line under a form that asks for an email: pressing the button means consent to
 * personal data processing and the privacy policy. Links open in a new tab so the
 * form keeps what was typed.
 */
const ConsentLine = (props: IConsentLineProps) => {
  const { buttonLabel, className } = props
  const { t } = useTranslation()
  const hintId = useId()

  const linkProps = {
    target: '_blank',
    rel: 'noopener noreferrer',
    'aria-describedby': hintId,
  } as const

  return (
    <Typography variant="small" muted className={className}>
      <Trans
        i18nKey="legal.consentLine"
        values={{ button: buttonLabel }}
        components={{
          consent: (
            <Link to={CONSENT_PATH} {...linkProps}>
              {null}
            </Link>
          ),
          privacy: (
            <Link to={PRIVACY_PATH} {...linkProps}>
              {null}
            </Link>
          ),
        }}
      />
      <VisuallyHidden id={hintId}>{t('legal.newTab')}</VisuallyHidden>
    </Typography>
  )
}

export default ConsentLine
