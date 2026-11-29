import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'

import { ConsentPage, PrivacyPage } from './LegalPage'

function renderAt(path: string, page: React.ReactNode) {
  return render(<MemoryRouter initialEntries={[path]}>{page}</MemoryRouter>)
}

describe('LegalPage', () => {
  it.each([
    [
      '/privacy',
      <PrivacyPage key="p" />,
      'Политика конфиденциальности',
      'Политика конфиденциальности | Драконск',
    ],
    [
      '/consent',
      <ConsentPage key="s" />,
      'Согласие на обработку персональных данных',
      'Согласие на обработку персональных данных | Драконск',
    ],
  ])(
    '%s has its own h1, title and the study-project note',
    (path, page, h1, title) => {
      renderAt(path, page)

      expect(
        screen.getByRole('heading', { level: 1, name: h1 }),
      ).toBeInTheDocument()
      expect(document.title).toBe(title)
      expect(screen.getByText('Это учебный проект')).toBeInTheDocument()
      expect(
        screen.getAllByRole('link', { name: 'hello@drakonsk.ru' })[0],
      ).toHaveAttribute('href', 'mailto:hello@drakonsk.ru')
    },
  )

  it('privacy policy mentions browser storage and mail, not payment processors', () => {
    renderAt('/privacy', <PrivacyPage />)

    expect(screen.getByText(/localStorage/)).toBeInTheDocument()
    expect(screen.getByText(/Почтовый сервис Resend/)).toBeInTheDocument()
    expect(screen.queryByText(/ЮKassa/)).not.toBeInTheDocument()
    expect(screen.queryByText(/Драконокоины/)).not.toBeInTheDocument()
  })
})
