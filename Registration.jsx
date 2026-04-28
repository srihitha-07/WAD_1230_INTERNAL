import { useState } from 'react'

function Registration() {
  const [form, setForm] = useState({ name: '', email: '', role: '', password: '' })
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage(`Registration successful for ${form.name || 'new employee'}!`)
    setForm({ name: '', email: '', role: '', password: '' })
  }

  return (
    <section className="page-card">
      <h2>Employee Registration</h2>
      <p>Register a new employee account for the management system.</p>

      <form className="form-grid" onSubmit={handleSubmit}>

        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="enter your email"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder="set a password"
            required
          />
        </div>

        <button type="submit" className="button-primary">
          Register
        </button>
      </form>

      {message && <div className="message">{message}</div>}
    </section>
  )
}

export default Registration
