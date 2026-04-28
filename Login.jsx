import { useState } from 'react'

function Login() {
  const [credentials, setCredentials] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setCredentials((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage(`Logged in as ${credentials.email || 'employee'} successfully.`)
    setCredentials({ email: '', password: '' })
  }

  return (
    <section className="page-card">
      <h2>Employee Login</h2>
      <p>Enter your credentials below to access the portal.</p>

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={credentials.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={credentials.password}
            onChange={handleChange}
            placeholder="Enter your password"
            required
          />
        </div>

        <button type="submit" className="button-primary">
          Login
        </button>
      </form>

      {message && <div className="message">{message}</div>}
    </section>
  )
}

export default Login
