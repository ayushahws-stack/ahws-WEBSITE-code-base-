import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import PageBanner from '../components/PageBanner';

export default function PageUnavailable({ title = 'Page Unavailable' }) {
  return (
    <main className="page-unavailable">
      <Helmet>
        <title>{title} – Not Available | Academic Heights World School</title>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <PageBanner
        title={title}
        image="./new images/School/Campus/624A2934.jpg"
      />

      <div className="container" style={{ textAlign: 'center', padding: '90px 20px', minHeight: '48vh' }}>
        <div
          aria-hidden="true"
          style={{
            width: '88px',
            height: '88px',
            margin: '0 auto 24px',
            borderRadius: '50%',
            background: 'var(--primary)',
            border: '3px solid var(--secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--secondary)',
            boxShadow: '0 10px 28px rgba(0, 33, 71, 0.18)',
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
          </svg>
        </div>
        <h2 style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '14px', fontWeight: 800 }}>
          Not Available for Now
        </h2>
        <p style={{ fontSize: '1.08rem', color: 'var(--text-muted)', maxWidth: '560px', margin: '0 auto 36px', lineHeight: 1.7 }}>
          The {title} section is currently unavailable. Please check back later or contact the school office for updates.
        </p>
        <Link
          to="/"
          className="btn btn-primary"
          style={{
            display: 'inline-block',
            padding: '12px 30px',
            borderRadius: '8px',
            textDecoration: 'none',
            background: 'var(--primary)',
            color: '#ffffff',
            fontWeight: 700,
          }}
        >
          Return to Homepage
        </Link>
      </div>
    </main>
  );
}
