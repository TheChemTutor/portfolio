/* Contact section with a CTA, copy-to-clipboard, and social links. */
import React, { useState } from 'react'

const EMAIL = 'kuwalisean5@gmail.com'

const LINKS = [
  { icon: '✉',  href: `mailto:${EMAIL}`,                                    label: EMAIL,                              external: false },
  { icon: 'in', href: 'https://linkedin.com/in/sean-kuwali-07b5932aa',       label: 'linkedin.com/in/sean-kuwali-07b5932aa', external: true },
  { icon: '📷', href: 'https://instagram.com/Scared_Of_Therapy',            label: '@Scared_Of_Therapy',               external: true },
  { icon: '📍', label: 'Gaborone / Palapye, Botswana',  noLink: true },
  { icon: '📞', label: '+267 777 983 92',                noLink: true },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  /* Copies the email address to clipboard and resets the label after 2 seconds. */
  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div id="contact">
      <div className="contact-inner">

        {/* Left: headline, description, action buttons */}
        <div className="fade-in">
          <h2 className="contact-big">
            Let's Build<br />
            Something <em>Great</em>
          </h2>

          <p className="contact-desc">
            I'm currently interning at Spectrum Analytics and open to new opportunities,
            collaborations, and interesting projects. Reach out about software development,
            backend systems, or just to connect.
          </p>

          <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            <a href={`mailto:${EMAIL}`} className="btn-primary">
              Send Email
            </a>
            <button
              onClick={copyEmail}
              className="btn-secondary"
              style={{ cursor: 'pointer', border: '2px solid var(--violet)', color: 'var(--lavender)', background: 'transparent', fontFamily: 'var(--display)', fontSize: '1rem', letterSpacing: '0.1em', padding: '0.88rem 2.2rem' }}
            >
              {copied ? 'Copied!' : 'Copy Email'}
            </button>
          </div>
        </div>

        {/* Right: individual contact link rows */}
        <div className="contact-links fade-in" style={{ transitionDelay: '0.15s' }}>
          {LINKS.map((link, i) =>
            link.noLink ? (
              <div key={i} className="contact-link" style={{ cursor: 'default' }}>
                <div className="cl-icon">{link.icon}</div>
                {link.label}
              </div>
            ) : (
              <a
                key={i}
                href={link.href}
                className="contact-link"
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
              >
                <div className="cl-icon">{link.icon}</div>
                {link.label}
              </a>
            )
          )}
        </div>

      </div>
    </div>
  )
}
