"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    // Immediately redirect to home page on wrong URL
    router.replace('/');
  }, [router]);

  return (
    <div style={{
      minHeight: '75vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1rem',
      backgroundColor: '#f8fafc'
    }}>
      <div style={{
        maxWidth: '520px',
        width: '100%',
        background: '#ffffff',
        padding: '3rem 2rem',
        borderRadius: '16px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.06)',
        border: '1px solid #e2e8f0',
        textAlign: 'center'
      }}>
        <div style={{
          width: '72px',
          height: '72px',
          margin: '0 auto 1.5rem',
          borderRadius: '50%',
          backgroundColor: '#fee2e2',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--primary-color)',
          fontSize: '2rem'
        }}>
          <i className="fas fa-compass fa-spin" style={{ animationDuration: '3s' }}></i>
        </div>

        <h1 style={{
          fontSize: '1.85rem',
          fontWeight: '800',
          color: 'var(--secondary-color)',
          marginBottom: '0.5rem'
        }}>
          Page Not Found
        </h1>

        <h2 style={{
          fontSize: '1.1rem',
          fontWeight: '600',
          color: '#64748b',
          marginBottom: '0.75rem'
        }}>
          Requested Page Not Found
        </h2>

        <p style={{
          color: '#64748b',
          fontSize: '1rem',
          lineHeight: '1.6',
          marginBottom: '1.75rem'
        }}>
          The page you requested does not exist. Redirecting you to the home page...
        </p>

        <Link
          href="/"
          className="btn btn-primary"
          style={{
            padding: '12px 28px',
            fontSize: '0.95rem',
            fontWeight: '700',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <i className="fas fa-home"></i> Go to Home Page Now
        </Link>
      </div>
    </div>
  );
}

