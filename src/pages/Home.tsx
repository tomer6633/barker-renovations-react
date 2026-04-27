import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import TapToCall from '../components/TapToCall'
import { business } from '../data/BusinessData'

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    if (heroRef.current) {
      heroRef.current.style.backgroundImage = `url('${business.heroImage}')`
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).style.opacity = '1'
          ;(e.target as HTMLElement).style.transform = 'translateY(0)'
        }
      }),
      { threshold: 0.1 }
    )
    cardsRef.current.forEach(el => {
      if (el) {
        el.style.opacity = '0'
        el.style.transform = 'translateY(28px)'
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
        observer.observe(el)
      }
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />

      <div className="hero" ref={heroRef}>
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">Sarnia's Top-Rated Renovation Specialist</div>
          <h1>Sarnia's Trusted Home <span>Renovation</span> Expert</h1>
          <p>From full bathroom transformations to everyday home repairs — done right the first time.</p>
          <div className="hero-buttons">
            <a href={`tel:${business.phone}`} className="btn-primary">{business.phoneDisplay} — Free Estimate</a>
            <a href="#services" className="btn-outline">See Our Work</a>
          </div>
        </div>
      </div>

      <div className="stats-bar">
        <div className="stat-item"><div className="stat-number">{business.rating}★</div><div className="stat-label">Google Rating</div></div>
        <div className="stat-item"><div className="stat-number">{business.reviewCount}+</div><div className="stat-label">5-Star Reviews</div></div>
        <div className="stat-item"><div className="stat-number">Free</div><div className="stat-label">Estimates</div></div>
        <div className="stat-item"><div className="stat-number">Local</div><div className="stat-label">Sarnia Owner</div></div>
      </div>

      <section id="services" className="section">
        <div className="container">
          <div className="section-header">
            <h2>What We Do</h2>
            <p>From full bathroom rebuilds to everyday repairs — Josh handles it with care and keeps his quotes honest.</p>
          </div>
          <div className="services-grid">
            {business.services.map((s, i) => (
              <Link
                key={s.id}
                to={`/service/${s.id}`}
                className="service-card"
                ref={el => { cardsRef.current[i] = el }}
              >
                <img src={s.image} alt={s.title} loading="lazy" />
                <div className="service-card-body">
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <div className="service-card-arrow">See Details →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="review-section">
        <div className="review-stars">★★★★★</div>
        <div className="review-text">"{business.recentReview}"</div>
        <div className="review-author">— {business.reviewerName}, Sarnia ON</div>
        <div className="review-rating">{business.rating} Stars · {business.reviewCount} Google Reviews</div>
      </div>

      <section className="section section-alt">
        <div className="container">
          <div className="about-grid">
            <div className="about-img">
              <img src="https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=800&q=80" alt="Josh Barker, Owner" />
            </div>
            <div className="about-content">
              <h2>Local. Honest. Done Right.</h2>
              <p>Josh Barker is a Sarnia-based contractor known for showing up on time, listening closely, and delivering results you're proud of.</p>
              <p>Whether it's a full bathroom overhaul or a quick home repair, Josh brings the same attention to detail every single time.</p>
              <ul className="trust-list">
                <li>Free estimates — no obligation</li>
                <li>LGBTQ+ friendly business</li>
                <li>Prompt communication (text or voicemail)</li>
                <li>Fair, transparent pricing</li>
                <li>Sarnia-based, fully local</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="contact-section">
        <div className="container">
          <h2>Ready to Start Your Project?</h2>
          <p>Call or text Josh today for a free estimate. No pushy sales — just honest answers.</p>
          <a href={`tel:${business.phone}`} className="contact-phone">{business.phoneDisplay}</a>
          <div className="contact-sub">Text or voicemail welcome · Sarnia & surrounding area</div>
        </div>
      </div>

      <footer>
        <p>{business.name} · {business.city} · <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a></p>
        <p style={{ marginTop: 8 }}>© {new Date().getFullYear()} {business.name}. All rights reserved.</p>
      </footer>

      <TapToCall />
    </>
  )
}
