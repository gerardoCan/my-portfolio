import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

describe('Routing', () => {
  test('renders Home page on default route', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    )

    // Something unique from Home.jsx
    expect(
      screen.getByText(/Hi, I'm/i)
    ).toBeInTheDocument()
  })

  test('renders 404 page for unknown route', () => {
    render(
      <MemoryRouter initialEntries={['/this-route-does-not-exist']}>
        <App />
      </MemoryRouter>
    )

    // Something from NotFound.jsx
    expect(
      screen.getByText(/404/i)
    ).toBeInTheDocument()
  })
})
