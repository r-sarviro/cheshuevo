import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

const TOUCH_QUERY = '(hover: none) and (pointer: coarse)'

function isTouchScreen(): boolean {
  return (
    typeof window !== 'undefined' && !!window.matchMedia?.(TOUCH_QUERY).matches
  )
}

/** How to take off, said for this device: a tap on phones, keys and a click elsewhere. */
export function useFlightHint(): string {
  const { t } = useTranslation()
  const [touch, setTouch] = useState(isTouchScreen)

  useEffect(() => {
    const query = window.matchMedia?.(TOUCH_QUERY)
    if (!query) return undefined
    const update = () => setTouch(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return touch ? t('play.hintTouch') : t('play.hintKeys')
}
