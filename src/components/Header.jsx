import { useEffect, useState } from 'react'
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa6'

const navigation = [
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Projects', id: 'projects' },
]

export default function Header() {
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    if (!('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver((entries) => {
      const activeEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)[0]

      if (activeEntry) setActiveSection(activeEntry.target.id)
    }, { rootMargin: '-18% 0px -68% 0px' })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="profile-sidebar">
      <a className="skip-link" href="#about">Skip to content</a>
      <div className="profile-sidebar__intro">
        <a className="profile-sidebar__name" href="#about">Prince Sibanda</a>
        <h1>Software Developer</h1>
        <p className="profile-sidebar__lead">I create full-stack websites, mobile and desktop apps, and professional designs that elevate businesses.</p>
        <nav className="profile-nav" aria-label="In-page navigation">
          <ul>
            {navigation.map((link) => (
              <li key={link.id}>
                <a
                  className={activeSection === link.id ? 'is-active' : ''}
                  href={`#${link.id}`}
                  onClick={() => setActiveSection(link.id)}
                  aria-current={activeSection === link.id ? 'location' : undefined}
                >
                  <span className="profile-nav__line" aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <ul className="profile-social" aria-label="Social media">
        <li><a href="https://github.com/prince-sibs" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)"><FaGithub size={19} aria-hidden="true" /></a></li>
        <li><a href="https://www.linkedin.com/in/prince-sibanda-a40838446" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><FaLinkedin size={19} aria-hidden="true" /></a></li>
        <li><a href="https://whatsapp.com/channel/0029Vb9Jt3s7YSd96Wr1gp1m" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp channel (opens in a new tab)"><FaWhatsapp size={19} aria-hidden="true" /></a></li>
      </ul>
    </header>
  )
}
