import React from 'react';
import { Link } from 'react-router-dom';

function Products() {
  return (
    <section
      style={{
        minHeight: '72vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 20px',
        background:
          'radial-gradient(circle at top center, #112d21 0%, #091c15 55%, #050f0b 100%)',
        color: '#ffffff',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <style>{`
        .ss-gold-btn {
          background-color: #ebc656;
          color: #0b1913;
          border: 1px solid #ebc656;
          transition: transform 0.2s ease, background-color 0.2s ease;
        }
        .ss-gold-btn:hover {
          background-color: #f4d470;
          transform: translateY(-2px);
        }
        .ss-outline-btn {
          background-color: transparent;
          color: #ebc656;
          border: 1px solid rgba(235, 198, 86, 0.55);
          transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
        }
        .ss-outline-btn:hover {
          background-color: rgba(235, 198, 86, 0.12);
          border-color: #ebc656;
          transform: translateY(-2px);
        }
        .ss-dot {
          animation: ssPulse 1.8s infinite ease-in-out;
        }
        @keyframes ssPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.8); }
        }
      `}</style>

      <div
        style={{
          maxWidth: '680px',
          width: '100%',
          padding: '48px 32px',
          borderRadius: '16px',
          background: 'rgba(10, 28, 21, 0.65)',
          border: '1px solid rgba(235, 198, 86, 0.2)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
        }}
      >
        {/* Status Badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '7px 16px',
            borderRadius: '999px',
            backgroundColor: 'rgba(235, 198, 86, 0.1)',
            border: '1px solid rgba(235, 198, 86, 0.35)',
            color: '#ebc656',
            fontSize: '0.78rem',
            fontWeight: '700',
            letterSpacing: '1.8px',
            textTransform: 'uppercase',
            marginBottom: '24px',
          }}
        >
          <span
            className="ss-dot"
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: '#ebc656',
              display: 'inline-block',
            }}
          />
          Coming Soon
        </div>

        {/* Heading */}
        <h1
          style={{
            fontSize: 'clamp(1.9rem, 4vw, 2.85rem)',
            fontWeight: '700',
            lineHeight: '1.2',
            margin: '0 0 18px 0',
            color: '#f8faf8',
            letterSpacing: '-0.3px',
          }}
        >
          Our Product Catalogue Is{' '}
          <span style={{ color: '#ebc656' }}>Under Crafting</span>
        </h1>

        {/* Divider */}
        <div
          style={{
            width: '64px',
            height: '2px',
            backgroundColor: '#ebc656',
            margin: '0 auto 22px auto',
            opacity: 0.8,
          }}
        />

        {/* Subtitle */}
        <p
          style={{
            fontSize: '1.05rem',
            lineHeight: '1.7',
            color: '#c7d3ce',
            margin: '0 auto 36px auto',
            maxWidth: '540px',
          }}
        >
          We are currently curating our online showcase to bring you our
          signature furniture collections with complete specifications and custom
          finish options. This section will be live soon.
        </p>

        {/* Action Buttons */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '14px',
            justifyContent: 'center',
            marginBottom: '26px',
          }}
        >
          <Link
            to="/custom-furniture"
            className="ss-gold-btn"
            style={{
              padding: '13px 26px',
              borderRadius: '8px',
              fontSize: '0.95rem',
              fontWeight: '600',
              textDecoration: 'none',
            }}
          >
            Explore Custom Furniture
          </Link>

          <Link
            to="/get-a-quote"
            className="ss-outline-btn"
            style={{
              padding: '13px 26px',
              borderRadius: '8px',
              fontSize: '0.95rem',
              fontWeight: '600',
              textDecoration: 'none',
            }}
          >
            Get a Quote
          </Link>
        </div>

        {/* Helper Link */}
        <p
          style={{
            fontSize: '0.9rem',
            color: '#93a69e',
            margin: 0,
          }}
        >
          Need a guided walkthrough in the meantime?{' '}
          <Link
            to="/video-call"
            style={{
              color: '#ebc656',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
              fontWeight: '500',
            }}
          >
            Book a Live Video Call
          </Link>
        </p>
      </div>
    </section>
  );
}

export default Products;