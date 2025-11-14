import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container py-5 text-center">
      <h1 className="display-4">404</h1>
      <p className="lead">Oops! The page you're looking for doesn't exist.</p>
      <p>
        You can go back to the{' '}
        <Link to="/" className="btn btn-outline-primary">
          Home Page
        </Link>
      </p>
    </section>
  )
}
