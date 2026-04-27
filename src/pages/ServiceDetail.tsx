import { useParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import TapToCall from '../components/TapToCall'
import { business } from '../data/BusinessData'

export default function ServiceDetail() {
  const { id } = useParams()
  const service = business.services.find(s => s.id === id)

  if (!service) return (
    <>
      <Navbar />
      <div style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Service not found</h2>
        <Link to="/" style={{ color: '#e8882a' }}>← Back to Home</Link>
      </div>
    </>
  )

  return (
    <>
      <Navbar />
      <div className="detail-hero">
        <h1>{service.title}</h1>
        <p>{service.description}</p>
      </div>
      <div className="detail-content">
        <Link to="/" className="back-btn">← Back to All Services</Link>
        <img src={service.image} alt={service.title} />
        <h2>What's Included</h2>
        <ul>
          {service.details.map((d, i) => <li key={i}>{d}</li>)}
        </ul>
        <div className="cta-block">
          <h3>Get a Free Estimate</h3>
          <p>Ready to get started? Call or text Josh — he'll give you a straight answer and a fair quote.</p>
          <a href={`tel:${business.phone}`} className="btn-primary">{business.phoneDisplay}</a>
        </div>
      </div>
      <TapToCall />
    </>
  )
}
