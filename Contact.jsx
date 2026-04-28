import { useState } from 'react'

function Contact() {
  const [details, setDetails] = useState({ name: '', email: '', message: '' })
  const [received, setReceived] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setDetails((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setReceived(true)
    setDetails({ name: '', email: '', message: '' })
  }

  return (
    <section className="page-card">
      <h2>Contact HR</h2>
      <p>Send a quick message to the employee support team.</p>

      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            value={details.name}
            onChange={handleChange}
            placeholder="enter your name"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={details.email}
            onChange={handleChange}
            placeholder="enter your email"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            value={details.message}
            onChange={handleChange}
            placeholder="How can we help you?"
            required
          />
        </div>

        <button type="submit" className="button-primary">
          Send message
        </button>
      </form>

      {received && <div className="message">Your message has been sent. We will reply shortly.</div>}
    </section>
  )
}

export default Contact
