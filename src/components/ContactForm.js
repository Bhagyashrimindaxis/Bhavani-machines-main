"use client";

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { submitWebsiteEnquiry } from '@/lib/mindaxisCrm';

export default function ContactForm() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get('product') || '';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    subject: productParam ? `Enquiry for ${productParam}` : '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(productParam);
  const [submitted, setSubmitted] = useState(false);
  const [submittedDetails, setSubmittedDetails] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (productParam) {
      setSelectedProduct(productParam);
      setFormData((prev) => ({
        ...prev,
        subject: `Enquiry for ${productParam}`
      }));
    }
  }, [productParam]);

  // Validation function
  const validateField = (name, value) => {
    let error = '';
    const trimmed = (value || '').trim();

    switch (name) {
      case 'fullName':
        if (!trimmed) {
          error = 'Full Name is compulsory.';
        } else if (trimmed.length < 2) {
          error = 'Please enter at least 2 characters.';
        }
        break;

      case 'email':
        if (!trimmed) {
          error = 'Email address is compulsory.';
        } else {
          // Standard RFC 5322 email regex
          const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
          if (!emailRegex.test(trimmed)) {
            error = 'Please enter a valid email address (e.g. name@example.com).';
          }
        }
        break;

      case 'phone':
        if (!trimmed) {
          error = 'Phone number is compulsory.';
        } else {
          // Extract digits only
          const digits = trimmed.replace(/\D/g, '');
          if (digits.length < 10) {
            error = 'Please enter a valid phone number (minimum 10 digits).';
          } else if (digits.length > 15) {
            error = 'Phone number cannot exceed 15 digits.';
          }
        }
        break;

      case 'address':
        if (!trimmed) {
          error = 'Address is compulsory.';
        } else if (trimmed.length < 5) {
          error = 'Please enter your complete address (at least 5 characters).';
        }
        break;

      case 'subject':
        if (!trimmed) {
          error = 'Subject is compulsory.';
        }
        break;

      case 'message':
        if (!trimmed) {
          error = 'Message is compulsory.';
        } else if (trimmed.length < 10) {
          error = 'Please enter at least 10 characters for your message.';
        }
        break;

      default:
        break;
    }

    return error;
  };

  const validateAll = () => {
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const err = validateField(key, formData[key]);
      if (err) newErrors[key] = err;
    });
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Real-time validation if field was touched
    if (touched[name]) {
      const err = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const err = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError('');

    // Mark all fields as touched
    const allTouched = {
      fullName: true,
      email: true,
      phone: true,
      address: true,
      subject: true,
      message: true
    };
    setTouched(allTouched);

    const validationErrors = validateAll();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await submitWebsiteEnquiry({
        name: formData.fullName,
        phoneNumber: formData.phone,
        email: formData.email,
        message: formData.message,
        extraFields: [
          { label: 'Subject', value: formData.subject },
          { label: 'Address', value: formData.address },
          { label: 'Selected Machine', value: selectedProduct }
        ]
      });

      setSubmittedDetails({
        fullName: formData.fullName.trim(),
        subject: formData.subject.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim()
      });
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        subject: '',
        message: ''
      });
      setErrors({});
      setTouched({});
      setSelectedProduct('');
      setSubmitted(true);
    } catch {
      setSubmitError('Unable to submit your enquiry at the moment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      subject: '',
      message: ''
    });
    setErrors({});
    setTouched({});
    setSelectedProduct('');
    setSubmittedDetails(null);
    setSubmitError('');
    setSubmitted(false);
  };

  return (
    <div className="form-box">
      <h3>Send an Inquiry</h3>
      <p>Fill out the form below and our machinery specialists will respond within a few hours.</p>

      {selectedProduct && (
        <div style={{
          backgroundColor: '#eff6ff',
          border: '1px solid #bfdbfe',
          borderRadius: '8px',
          padding: '10px 14px',
          marginBottom: '1.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.88rem',
          color: '#1e40af'
        }}>
          <div>
            <i className="fas fa-cog fa-spin" style={{ marginRight: '8px', color: 'var(--primary-color)' }}></i>
            Selected Machine: <strong>{selectedProduct}</strong>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedProduct('');
              setFormData((prev) => ({ ...prev, subject: '' }));
            }}
            style={{
              background: 'none',
              border: 'none',
              color: '#64748b',
              cursor: 'pointer',
              fontSize: '0.85rem'
            }}
            title="Clear selected machine"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
      )}

      {submitted ? (
        <div style={{
          backgroundColor: '#ecfdf5',
          border: '1px solid #a7f3d0',
          borderRadius: '8px',
          padding: '2rem 1.5rem',
          textAlign: 'center',
          color: '#065f46'
        }}>
          <i className="fas fa-check-circle" style={{ fontSize: '3rem', color: '#10b981', marginBottom: '1rem', display: 'block' }}></i>
          <h4 style={{ fontWeight: 800, fontSize: '1.35rem', marginBottom: '0.5rem', color: '#065f46' }}>
            Inquiry Submitted Successfully!
          </h4>
          <p style={{ fontSize: '0.95rem', margin: '0 auto 1.5rem', maxWidth: '420px', lineHeight: 1.6, color: '#047857' }}>
            Thank you, <strong>{submittedDetails?.fullName || 'Customer'}</strong>! Your enquiry has been submitted successfully{submittedDetails?.subject ? <> regarding <strong>{submittedDetails.subject}</strong></> : ''}. Our engineering team in Pune will contact you at <strong>{submittedDetails?.phone}</strong> or <strong>{submittedDetails?.email}</strong> shortly.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="btn btn-primary"
            style={{ padding: '10px 24px', fontSize: '0.9rem' }}
          >
            Send Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {/* 1. Full Name (Compulsory) */}
          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '6px', fontSize: '0.92rem', color: '#1e293b' }}>
              Full Name <span style={{ color: '#ef4444', fontWeight: 700 }}>*</span>
            </label>
            <input
              type="text"
              name="fullName"
              className="form-control"
              placeholder="e.g. Rajesh Sharma"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              style={{
                borderColor: errors.fullName && touched.fullName ? '#ef4444' : undefined,
                boxShadow: errors.fullName && touched.fullName ? '0 0 0 3px rgba(239, 68, 68, 0.15)' : undefined
              }}
              required
            />
            {errors.fullName && touched.fullName && (
              <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <i className="fas fa-exclamation-circle"></i> {errors.fullName}
              </span>
            )}
          </div>

          {/* 2. Email (Compulsory with Validation) */}
          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '6px', fontSize: '0.92rem', color: '#1e293b' }}>
              Email Address <span style={{ color: '#ef4444', fontWeight: 700 }}>*</span>
            </label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="name@example.com"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              style={{
                borderColor: errors.email && touched.email ? '#ef4444' : undefined,
                boxShadow: errors.email && touched.email ? '0 0 0 3px rgba(239, 68, 68, 0.15)' : undefined
              }}
              required
            />
            {errors.email && touched.email && (
              <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <i className="fas fa-exclamation-circle"></i> {errors.email}
              </span>
            )}
          </div>

          {/* 3. Phone no (Compulsory with Validation) */}
          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '6px', fontSize: '0.92rem', color: '#1e293b' }}>
              Phone Number <span style={{ color: '#ef4444', fontWeight: 700 }}>*</span>
            </label>
            <input
              type="tel"
              name="phone"
              className="form-control"
              placeholder="e.g. +91 9876543210 (10-digit mobile)"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              style={{
                borderColor: errors.phone && touched.phone ? '#ef4444' : undefined,
                boxShadow: errors.phone && touched.phone ? '0 0 0 3px rgba(239, 68, 68, 0.15)' : undefined
              }}
              required
            />
            {errors.phone && touched.phone && (
              <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <i className="fas fa-exclamation-circle"></i> {errors.phone}
              </span>
            )}
          </div>

          {/* 4. Address (Compulsory) */}
          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '6px', fontSize: '0.92rem', color: '#1e293b' }}>
              Address <span style={{ color: '#ef4444', fontWeight: 700 }}>*</span>
            </label>
            <input
              type="text"
              name="address"
              className="form-control"
              placeholder="e.g. Plot No. 12, MIDC Bhosari, Pune - 411026"
              value={formData.address}
              onChange={handleChange}
              onBlur={handleBlur}
              style={{
                borderColor: errors.address && touched.address ? '#ef4444' : undefined,
                boxShadow: errors.address && touched.address ? '0 0 0 3px rgba(239, 68, 68, 0.15)' : undefined
              }}
              required
            />
            {errors.address && touched.address && (
              <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <i className="fas fa-exclamation-circle"></i> {errors.address}
              </span>
            )}
          </div>

          {/* 5. Subject (Compulsory) */}
          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '6px', fontSize: '0.92rem', color: '#1e293b' }}>
              Subject <span style={{ color: '#ef4444', fontWeight: 700 }}>*</span>
            </label>
            <input
              type="text"
              name="subject"
              className="form-control"
              placeholder="e.g. Quotation for Continuous Band Sealer"
              value={formData.subject}
              onChange={handleChange}
              onBlur={handleBlur}
              style={{
                borderColor: errors.subject && touched.subject ? '#ef4444' : undefined,
                boxShadow: errors.subject && touched.subject ? '0 0 0 3px rgba(239, 68, 68, 0.15)' : undefined
              }}
              required
            />
            {errors.subject && touched.subject && (
              <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <i className="fas fa-exclamation-circle"></i> {errors.subject}
              </span>
            )}
          </div>

          {/* 6. Message (Compulsory) */}
          <div className="form-group" style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontWeight: 600, marginBottom: '6px', fontSize: '0.92rem', color: '#1e293b' }}>
              Message <span style={{ color: '#ef4444', fontWeight: 700 }}>*</span>
            </label>
            <textarea
              name="message"
              className="form-control"
              rows="4"
              placeholder={selectedProduct ? `Please describe your required capacity, pouch size, or operating requirements for ${selectedProduct}...` : "Write your message or machinery requirements here..."}
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              style={{
                borderColor: errors.message && touched.message ? '#ef4444' : undefined,
                boxShadow: errors.message && touched.message ? '0 0 0 3px rgba(239, 68, 68, 0.15)' : undefined
              }}
              required
            ></textarea>
            {errors.message && touched.message && (
              <span style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '5px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <i className="fas fa-exclamation-circle"></i> {errors.message}
              </span>
            )}
          </div>

          {submitError && (
            <div
              role="alert"
              style={{
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                color: '#b91c1c',
                borderRadius: '8px',
                padding: '10px 14px',
                marginBottom: '1rem',
                fontSize: '0.88rem',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <i className="fas fa-exclamation-triangle"></i>
              <span>{submitError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary w-100"
            style={{
              padding: '13px',
              fontSize: '1rem',
              fontWeight: 700,
              letterSpacing: '0.5px',
              opacity: isSubmitting ? 0.75 : 1,
              cursor: isSubmitting ? 'not-allowed' : 'pointer'
            }}
          >
            {isSubmitting ? (
              <>
                <i className="fas fa-spinner fa-spin" style={{ marginRight: '8px' }}></i> Sending Inquiry...
              </>
            ) : (
              <>
                <i className="fas fa-paper-plane" style={{ marginRight: '8px' }}></i> Send Inquiry
              </>
            )}
          </button>
          <p className="privacy-note" style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.82rem', color: '#94a3b8' }}>
            <i className="fas fa-lock" style={{ marginRight: '5px' }}></i> All fields marked with <span style={{ color: '#ef4444' }}>*</span> are compulsory. Your information is safe.
          </p>
        </form>
      )}
    </div>
  );
}
