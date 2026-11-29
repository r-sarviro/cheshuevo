import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'

import ConsentLine from './ConsentLine'

describe('ConsentLine', () => {
  it('names the real button and links both documents in a new tab', () => {
    render(
      <MemoryRouter>
        <ConsentLine buttonLabel="Получить код" />
      </MemoryRouter>,
    )

    expect(
      screen.getByText(/Нажимая "Получить код", вы соглашаетесь на/),
    ).toBeInTheDocument()

    const consent = screen.getByRole('link', {
      name: 'обработку персональных данных',
    })
    const privacy = screen.getByRole('link', {
      name: 'политику конфиденциальности',
    })
    expect(consent).toHaveAttribute('href', '/consent')
    expect(privacy).toHaveAttribute('href', '/privacy')
    for (const link of [consent, privacy]) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
      expect(link).toHaveAccessibleDescription('(откроется в новой вкладке)')
    }
  })
})
