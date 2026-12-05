
'use client';

import React, { useEffect, useState } from 'react';
import { submitWhatsAppEnquiry, trackWebsiteInteraction } from '@/lib/mindaxisCrm';

const DEFAULT_WHATSAPP_NUMBER = '917517950451';

function parseWhatsAppHref(href) {
  try {
    const url = new URL(href, window.location.origin);
    const phoneMatch = url.pathname.replace(/\//g, '').match(/^\d{10,15}$/);
    const businessNumber = phoneMatch ? phoneMatch[0] : DEFAULT_WHATSAPP_NUMBER;
    const prefilledText = url.searchParams.get('text') || '';
    return { businessNumber, prefilledText };
  } catch {
    return { businessNumber: DEFAULT_WHATSAPP_NUMBER, prefilledText: '' };
  }
}

function inferDefaultService(prefilledText) {
  if (prefilledText) {
    const aboutMatch = prefilledText.match(/(?:about|for|in)\s+(.+?)\.?$/i);
    if (aboutMatch && aboutMatch[1]) {
      return aboutMatch[1].trim();
    }
    return prefilledText.trim();
  }
  if (typeof document !== 'undefined') {
    const h1 = document.querySelector('main h1')?.textContent?.trim();
    if (h1 && h1.length <= 120) {
      return h1;
    }
  }
  return 'Packaging Machinery Enquiry';
}

function buildWhatsAppRedirectUrl({ businessNumber, prefilledText, name, phoneNumber, service }) {
  const intro = prefilledText
    ? prefilledText.trim()
    : 'Hello Bhawani Machines, I would like to enquire about your machinery.';
  const message = `${intro}\n\nName: ${name.trim()}\nPhone: ${phoneNumber.trim()}\nProduct / Service: ${service.trim()}`;
  return `https://wa.me/${businessNumber}?text=${encodeURIComponent(message)}`;
}

export default function MindAxisGlobalTracker() {
  const [modalTarget, setModalTarget] = useState(null);
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [service, setService] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [crmError, setCrmError] = useState('');

  useEffect(() => {
    const handleDocumentClick = (e) => {
      const anchor = e.target?.closest?.('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href') || '';
      if (!href) return;

      if (href.includes('wa.me/')) {
        if (anchor.dataset.skipWaModal === 'true') return;
        e.preventDefault();
        trackWebsiteInteraction('WhatsAppClick');

        const { businessNumber, prefilledText } = parseWhatsAppHref(href);
        setModalTarget({ businessNumber, prefilledText });
        setService(inferDefaultService(prefilledText));
        setFieldErrors({});
        setCrmError('');
        return;
      }

      if (href.startsWith('tel:')) {
        trackWebsiteInteraction('CallClick');
        return;
      }

      if (href.startsWith('mailto:') || href.includes('mail.google.com/mail/')) {
        trackWebsiteInteraction('EmailClick');
      }
    };

    document.addEventListener('click', handleDocumentClick, true);
    return () => document.removeEventListener('click', handleDocumentClick, true);
  }, []);

  useEffect(() => {
    if (!modalTarget) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !isSubmitting) {
        setModalTarget(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalTarget, isSubmitting]);

  const validateModal = () => {
    const errors = {};
    const trimmedName = name.trim();
    const digits = phoneNumber.replace(/\D/g, '');
    const trimmedService = service.trim();

    if (!trimmedName || trimmedName.length < 2) {
      errors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!digits || digits.length < 10 || digits.length > 15) {
      errors.phoneNumber = 'Please enter a valid 10 to 15 digit phone number.';
    }
    if (!trimmedService || trimmedService.length < 2) {
      errors.service = 'Please enter the product or service you are enquiring about.';
    }
    return errors;
  };

  const handleWhatsAppSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || !modalTarget) return;

    const errors = validateModal();
    setFieldErrors(errors);
    setCrmError('');
    if (Object.keys(errors).length > 0) return;

    // Open blank tab synchronously inside user click gesture to avoid popup blockers
    const waWindow = window.open('', '_blank');
    if (waWindow) {
      try {
        waWindow.opener = null;
      } catch {
        // Ignore cross-origin opener assignment issues
      }
    }

    setIsSubmitting(true);
    try {
      await submitWhatsAppEnquiry({
        name,
        phoneNumber,
        service,
      });

      const redirectUrl = buildWhatsAppRedirectUrl({
        businessNumber: modalTarget.businessNumber,
        prefilledText: modalTarget.prefilledText,
        name,
        phoneNumber,
        service,
      });

      if (waWindow && !waWindow.closed) {
        waWindow.location.href = redirectUrl;
      } else {
        window.location.href = redirectUrl;
      }

      setModalTarget(null);
      setName('');
      setPhoneNumber('');
      setService('');
      setFieldErrors({});
      setCrmError('');
    } catch {
      if (waWindow && !waWindow.closed) {
        waWindow.close();
      }
      setCrmError(
        'Unable to save your enquiry to our CRM right now. Please try again, or continue directly to WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!modalTarget) return null;

  const fallbackWhatsAppUrl = buildWhatsAppRedirectUrl({
    businessNumber: modalTarget.businessNumber,
    prefilledText: modalTarget.prefilledText,
    name: name || 'Customer',
    phoneNumber: phoneNumber || '-',
    service: service || 'Packaging Machinery Enquiry',
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-enquiry-modal-title"
      onClick={() => {
        if (!isSubmitting) setModalTarget(null);
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(15, 23, 42, 0.65)',
        backdropFilter: 'blur(3px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '460px',
          backgroundColor: '#ffffff',
          borderRadius: '14px',
          borderTop: '4px solid #25d366',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.25)',
          padding: '1.5rem 1.75rem',
          position: 'relative',
        }}
      >
        <button
          type="button"
          aria-label="Close WhatsApp enquiry modal"
          disabled={isSubmitting}
          onClick={() => setModalTarget(null)}
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            background: '#f1f5f9',
            border: 'none',
            borderRadius: '50%',
            width: '32px',
            height: '32px',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            color: '#475569',
          }}
        >
          <i className="fas fa-times"></i>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '0.5rem' }}>
          <span
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              backgroundColor: 'rgba(37, 211, 102, 0.14)',
              color: '#16a34a',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.25rem',
            }}
          >
            <i className="fab fa-whatsapp"></i>
          </span>
          <div>
            <h3
              id="whatsapp-enquiry-modal-title"
              style={{ margin: 0, fontSize: '1.2rem', fontWeight: 800, color: '#0f172a' }}
            >
              Quick WhatsApp Enquiry
            </h3>
            <p style={{ margin: 0, fontSize: '0.82rem', color: '#64748b' }}>
              Share your details to start chatting with Bhawani Machines
            </p>
          </div>
        </div>

        <form onSubmit={handleWhatsAppSubmit} noValidate style={{ marginTop: '1.1rem' }}>
          <div style={{ marginBottom: '0.9rem' }}>
            <label
              htmlFor="wa-enquiry-name"
              style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', color: '#1e293b', marginBottom: '5px' }}
            >
              Your Name <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              id="wa-enquiry-name"
              type="text"
              className="form-control"
              placeholder="e.g. Rajesh Sharma"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: '' }));
              }}
              required
            />
            {fieldErrors.name && (
              <span style={{ color: '#ef4444', fontSize: '0.78rem', display: 'block', marginTop: '4px' }}>
                {fieldErrors.name}
              </span>
            )}
          </div>

          <div style={{ marginBottom: '0.9rem' }}>
            <label
              htmlFor="wa-enquiry-phone"
              style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', color: '#1e293b', marginBottom: '5px' }}
            >
              Phone / WhatsApp Number <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              id="wa-enquiry-phone"
              type="tel"
              className="form-control"
              placeholder="e.g. +91 9876543210"
              value={phoneNumber}
              onChange={(e) => {
                setPhoneNumber(e.target.value);
                if (fieldErrors.phoneNumber) setFieldErrors((prev) => ({ ...prev, phoneNumber: '' }));
              }}
              required
            />
            {fieldErrors.phoneNumber && (
              <span style={{ color: '#ef4444', fontSize: '0.78rem', display: 'block', marginTop: '4px' }}>
                {fieldErrors.phoneNumber}
              </span>
            )}
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label
              htmlFor="wa-enquiry-service"
              style={{ display: 'block', fontWeight: 600, fontSize: '0.88rem', color: '#1e293b', marginBottom: '5px' }}
            >
              Product / Service <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              id="wa-enquiry-service"
              type="text"
              className="form-control"
              placeholder="e.g. Automatic Pouch Packing Machine"
              value={service}
              onChange={(e) => {
                setService(e.target.value);
                if (fieldErrors.service) setFieldErrors((prev) => ({ ...prev, service: '' }));
              }}
              required
            />
            {fieldErrors.service && (
              <span style={{ color: '#ef4444', fontSize: '0.78rem', display: 'block', marginTop: '4px' }}>
                {fieldErrors.service}
              </span>
            )}
          </div>

          {crmError && (
            <div
              role="alert"
              style={{
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#b91c1c',
                borderRadius: '8px',
                padding: '9px 12px',
                marginBottom: '0.9rem',
                fontSize: '0.82rem',
                lineHeight: 1.45,
              }}
            >
              <div>{crmError}</div>
              <a
                href={fallbackWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-skip-wa-modal="true"
                onClick={() => setModalTarget(null)}
                style={{
                  display: 'inline-block',
                  marginTop: '6px',
                  color: '#15803d',
                  fontWeight: 700,
                  textDecoration: 'underline',
                }}
              >
                Continue to WhatsApp without CRM save
              </a>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              width: '100%',
              backgroundColor: '#25d366',
              color: '#ffffff',
              border: 'none',
              borderRadius: '8px',
              padding: '0.78rem 1rem',
              fontWeight: 700,
              fontSize: '0.95rem',
              cursor: isSubmitting ? 'not-allowed' : 'pointer',
              opacity: isSubmitting ? 0.75 : 1,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            {isSubmitting ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Connecting to WhatsApp...
              </>
            ) : (
              <>
                <i className="fab fa-whatsapp"></i>
                Continue to WhatsApp
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
