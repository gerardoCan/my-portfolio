import { render, screen } from '@testing-library/react'
import Projects from './Projects'

describe('Projects page', () => {
  test('renders project cards', () => {
    render(<Projects />)

    expect(
      screen.getByText(/Cube Game/i)
    ).toBeInTheDocument()

  })
})
