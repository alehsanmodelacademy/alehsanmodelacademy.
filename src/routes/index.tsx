import { createFileRoute } from '@tanstack/react-router'
import {
  BookOpen,
  GraduationCap,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const highlights = [
  {
    icon: BookOpen,
    title: 'Focused Learning',
    text: 'Calm classrooms, clear routines, and strong academic foundations for every learner.',
  },
  {
    icon: ShieldCheck,
    title: 'Character First',
    text: 'Daily habits that build respect, confidence, responsibility, and care for community.',
  },
  {
    icon: Sparkles,
    title: 'Bright Futures',
    text: 'A balanced school culture where knowledge and personal growth move together.',
  },
]

function Home() {
  return (
    <main className="site-shell">
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="logo-container">
              <img
                src="/images/logo.png"
                alt="AL Ehsan Model Academy Logo"
              />
            </div>
            <p className="eyebrow">L.C.M-11, Panditpur, Rupandehi</p>
            <h1>AL Ehsan Model Academy</h1>
            <p className="hero-tagline">Knowledge • Character • Excellence</p>
            <p className="hero-intro">
              Building strong foundations and shaping bright futures through
              thoughtful teaching, disciplined care, and a school environment
              designed for steady growth.
            </p>
            <div className="hero-actions">
              <a href="#map" className="primary-link">
                <MapPin size={18} aria-hidden="true" />
                Find Us
              </a>
              <a href="tel:+9779704922117" className="secondary-link">
                <Phone size={18} aria-hidden="true" />
                Call School
              </a>
            </div>
          </div>

          <div className="hero-panel" aria-label="Academy values">
            <div className="panel-ribbon">
              <GraduationCap size={22} aria-hidden="true" />
              Model Academy
            </div>
            <div className="panel-card large">
              <span>01</span>
              <strong>Academic discipline</strong>
            </div>
            <div className="panel-card offset">
              <span>02</span>
              <strong>Respectful character</strong>
            </div>
            <div className="panel-card">
              <span>03</span>
              <strong>Community confidence</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="highlights" aria-label="School highlights">
        {highlights.map((item) => {
          const Icon = item.icon
          return (
            <article key={item.title} className="highlight-card">
              <Icon size={28} aria-hidden="true" />
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          )
        })}
      </section>

      <section className="statement">
        <div>
          <p className="eyebrow">Our Commitment</p>
          <h2>Building Strong Foundations, Shaping Bright Futures</h2>
        </div>
        <p>
          AL Ehsan Model Academy serves families in Panditpur with a learning
          experience centered on knowledge, character, and excellence. The
          academy keeps communication simple, location details accessible, and
          contact paths visible for parents and guardians.
        </p>
      </section>

      <section id="map" className="map-section">
        <div className="section-heading">
          <p className="eyebrow">Visit Us</p>
          <h2>Find Us</h2>
        </div>

        <iframe
          title="Map to AL Ehsan Model Academy in Panditpur, Rupandehi, Nepal"
          src="https://www.google.com/maps?q=Panditpur,Rupandehi,Nepal&output=embed"
          width="100%"
          height="400"
          style={{ border: 0, borderRadius: '10px' }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      <a
        href="https://wa.me/9779704922117"
        className="whatsapp-btn"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with AL Ehsan Model Academy on WhatsApp"
      >
        <MessageCircle size={30} aria-hidden="true" />
      </a>

      <footer>
        <h3>AL Ehsan Model Academy</h3>
        <p>Building Strong Foundations, Shaping Bright Futures</p>
        <p>L.C.M-11, Panditpur, Rupandehi, Nepal</p>
        <p>Phone: +977 9704922117</p>
        <p>Email: alehsanmodelacademy11@gmail.com</p>
        <p>© 2026 AL Ehsan Model Academy. All Rights Reserved.</p>
      </footer>
    </main>
  )
}
