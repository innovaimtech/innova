import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from '@/pages/Home'

describe('Home', () => {
  it('muestra el mensaje principal y los servicios clave', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    )

    expect(screen.getByText(/la cara visible de tu negocio/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /^desarrollo web$/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /^transformación digital$/i })).toBeInTheDocument()
    expect(screen.getAllByText(/\+56 963329045/i).length).toBeGreaterThan(0)
  })
})
