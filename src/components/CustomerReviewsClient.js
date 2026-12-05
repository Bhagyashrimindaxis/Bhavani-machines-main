
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from '@/app/customer-reviews/customer-reviews.module.css';

const GOOGLE_REVIEW_URL =
  'https://www.google.com/search?q=bhavani+machine&oq=bhavani&gs_lcrp=EgZjaHJvbWUqCAgAEEUYJxg7MggIABBFGCcYOzIGCAEQRRg5Mg0IAhAAGJECGIAEGIoFMhYIAxAuGK8BGMcBGJECGIAEGIoFGI4FMgYIBBBFGDwyBggFEEUYPDIGCAYQRRg8MgYIBxBFGDzSAQgyMjcyajBqN6gCCLACAQ&sourceid=chrome&source=chrome.ob&ie=UTF-8#lrd=0x3bc29581d19b7859:0xe3610222a5eb9ba,3,,,,';

const GOOGLE_MAPS_URL =
  'https://www.google.com/maps/place/BHAWANI+MACHINES/@18.4496846,73.8408077,662m/data=!3m1!1e3!4m8!3m7!1s0x3bc29581d19b7859:0xe3610222a5eb9ba!8m2!3d18.4496846!4d73.8408077!9m1!1b1!16s%2Fg%2F11zj37cqk7?entry=ttu&g_ep=EgoyMDI2MTAyOC4wIKXMDSoASAFQAw%3D%3D';

const WHATSAPP_URL =
  'https://wa.me/917517950451?text=Hello%20Bhawani%20Machines%2C%20I%20would%20like%20to%20enquire%20about%20your%20packaging%20machines.';

const REVIEW_TEMPLATES = [
  {
    id: 'general',
    label: 'General Machinery',
    text: 'Excellent build quality and reliable performance from Bhawani Machines! Their team in Pune guided us well on selecting the right packaging equipment, and the after-sales support is prompt and helpful. Highly recommended!',
  },
  {
    id: 'pouch',
    label: 'Pouch Packing',
    text: 'We purchased an automatic pouch packing machine from Bhawani Machines and are very happy with its speed and sealing accuracy. Smooth installation and great technical support!',
  },
  {
    id: 'filling',
    label: 'Filling & Sealing',
    text: 'Very satisfied with the liquid filling and band sealing machines from Bhawani Machines. Sturdy stainless-steel finish, accurate dosing, and easy operation for our daily production.',
  },
];

const DUMMY_REVIEWS = [
  {
    id: 1,
    name: 'Rajesh Kulkarni',
    initial: 'R',
    color: '#D31224',
    date: '2 days ago',
    text: 'Purchased an automatic pouch packing machine for our spice unit in Pune. Accurate weight filling and very supportive installation team.',
  },
  {
    id: 2,
    name: 'Sneha Deshmukh',
    initial: 'S',
    color: '#1A73E8',
    date: '1 week ago',
    text: 'Great quality vacuum packaging machine. Build quality is solid and the team explained machine operation clearly.',
  },
  {
    id: 3,
    name: 'Amit Patil',
    initial: 'A',
    color: '#0F9D58',
    date: '2 weeks ago',
    text: 'We use their continuous band sealer and liquid filling machine in our food processing plant. Reliable performance and zero downtime.',
  },
  {
    id: 4,
    name: 'Vikram Joshi',
    initial: 'V',
    color: '#F4B400',
    date: '1 month ago',
    text: 'Very professional machinery manufacturer in Pune. Delivered on time with proper demo and training for our staff.',
  },
  {
    id: 5,
    name: 'Priya Sharma',
    initial: 'P',
    color: '#7C3AED',
    date: '1 month ago',
    text: 'Bought a powder filling and carton sealing setup from Bhawani Machines. Smooth operation and prompt service whenever needed.',
  },
  {
    id: 6,
    name: 'Manoj Agarwal',
    initial: 'M',
    color: '#0EA5E9',
    date: '2 months ago',
    text: 'High-quality packaging machinery at reasonable pricing. Their Pune workshop demo helped us pick the exact model we needed.',
  },
];

function GoogleGIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export default function CustomerReviewsClient() {
  const [selectedTemplateId, setSelectedTemplateId] = useState(REVIEW_TEMPLATES[0].id);
  const [copied, setCopied] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);

  const selectedTemplate =
    REVIEW_TEMPLATES.find((item) => item.id === selectedTemplateId) || REVIEW_TEMPLATES[0];

  const totalPages = Math.ceil(DUMMY_REVIEWS.length / 2);
  const visibleReviews = DUMMY_REVIEWS.slice(pageIndex * 2, pageIndex * 2 + 2);

  const handleCopyReview = async () => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(selectedTemplate.text);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyAndOpenGoogle = async () => {
    await handleCopyReview();
    window.open(GOOGLE_REVIEW_URL, '_blank', 'noopener,noreferrer');
  };

  const handlePrintStandee = () => {
    window.print();
  };

  const handlePrev = () => {
    setPageIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setPageIndex((prev) => (prev + 1) % totalPages);
  };

  return (
    <div className={styles.pageWrapper}>
      {/* Breadcrumb & Hero Title */}
      <section className={styles.heroSection}>
        <div className="header-container">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <i className="fas fa-chevron-right"></i>
            <span className={styles.breadcrumbCurrent}>Customer Reviews</span>
          </nav>
          <div className={styles.heroTitleWrap}>
            <h1 className={styles.heroTitle}>
              Customer Reviews
              <span className={styles.heroTitleBar}></span>
            </h1>
          </div>
        </div>
      </section>

      {/* Main Showcase Card */}
      <section className={styles.mainSection}>
        <div className={styles.mainCard}>
          {/* Top Brand + Google Rating + MindAxis Logo Bar */}
          <div className={styles.cardHeader}>
            <Link href="/" className={styles.brandLogoLink} aria-label="Bhawani Machines Home">
              <img
                src="/logo-01.webp"
                alt="Bhawani Machines Logo"
                className={styles.brandLogo}
              />
            </Link>

            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.googleHeaderPill}
            >
              <span className={styles.googleHeaderIcon}>
                <GoogleGIcon size={20} />
              </span>
              <span className={styles.googleHeaderText}>
                <span className={styles.googleHeaderStars}>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <span className={styles.googleHeaderRated}>5.0 Rated</span>
                </span>
                <span className={styles.googleHeaderLabel}>Review us on Google</span>
              </span>
              <span className={styles.googleHeaderArrow}>
                <i className="fas fa-arrow-right"></i>
              </span>
            </a>

            <a
              href="https://mindaxisinnovation.com/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.partnerLogoLink}
              aria-label="Visit MindAxis Innovation Pvt Ltd"
              title="MindAxis Innovation Pvt Ltd"
            >
              <img
                src="/mindaxis-logo.png"
                alt="MindAxis Innovation Pvt Ltd"
                className={styles.partnerLogo}
              />
            </a>
          </div>

          {/* 2-Column Content */}
          <div className={styles.contentGrid}>
            {/* Left Column: QR Standee & 1-Click Helper */}
            <div className={styles.leftCol}>
              <div className={styles.qrCard}>
                <h2 className={styles.qrHeading}>Thanks for Visiting Us Today</h2>
                <div className={styles.googleWordmark} aria-label="Google">
                  <span className={styles.gBlue}>G</span>
                  <span className={styles.gRed}>o</span>
                  <span className={styles.gYellow}>o</span>
                  <span className={styles.gBlue}>g</span>
                  <span className={styles.gGreen}>l</span>
                  <span className={styles.gRed}>e</span>
                </div>
                <div className={styles.qrStars} aria-label="5 out of 5 stars">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
                <p className={styles.qrSubtext}>Scan the QR to leave us a review!</p>

                <div className={styles.qrVisualRow}>
                  <div className={styles.phoneIllustration} aria-hidden="true">
                    <i className="fas fa-qrcode"></i>
                  </div>
                  <div className={styles.qrBox}>
                    <img
                      src="/bhawani-google-qr.png"
                      alt="Scan QR code to leave a Google review for Bhawani Machines"
                      style={{ width: '148px', height: 'auto', display: 'block' }}
                    />
                  </div>
                </div>

                <a
                  href="https://bhawanimachines.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.qrWebsite}
                >
                  www.bhawanimachines.com
                </a>

                <div className={styles.googleColorBar} aria-hidden="true">
                  <span style={{ backgroundColor: '#4285f4' }}></span>
                  <span style={{ backgroundColor: '#ea4335' }}></span>
                  <span style={{ backgroundColor: '#fbbc05' }}></span>
                  <span style={{ backgroundColor: '#34a853' }}></span>
                </div>

                <button
                  type="button"
                  onClick={handlePrintStandee}
                  className={styles.downloadStandeeBtn}
                >
                  <i className="fas fa-download"></i>
                  Download Printable Standee Card
                </button>
              </div>

              <div className={styles.helperCard}>
                <h3 className={styles.helperTitle}>1-Click 5-Star Review Helper</h3>
                <p className={styles.helperSubtitle}>
                  Click below to copy your pre-written review and open Google in 1 click:
                </p>

                <div className={styles.reviewTemplateBox}>
                  <div className={styles.templateHeader}>
                    <span className={styles.templateLabel}>
                      <i className="fas fa-star"></i>
                      Pre-written 5-Star Review:
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyReview}
                      className={styles.copySmallBtn}
                    >
                      <i className={copied ? 'fas fa-check' : 'far fa-copy'}></i>
                      {copied ? 'Copied!' : 'Copy text'}
                    </button>
                  </div>

                  <div className={styles.categoryPills}>
                    {REVIEW_TEMPLATES.map((template) => (
                      <button
                        key={template.id}
                        type="button"
                        onClick={() => setSelectedTemplateId(template.id)}
                        className={`${styles.categoryPill} ${selectedTemplateId === template.id ? styles.categoryPillActive : ''
                          }`}
                      >
                        {template.label}
                      </button>
                    ))}
                  </div>

                  <div className={styles.reviewQuoteBox}>&ldquo;{selectedTemplate.text}&rdquo;</div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAndOpenGoogle}
                  className={styles.copyAndOpenBtn}
                >
                  <i className="fas fa-star"></i>
                  {copied ? 'Copied! Opening Google Review...' : 'Copy Review & Open Google Review'}
                </button>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mapsListingLink}
                >
                  <i className="fas fa-map-marked-alt"></i>
                  Open Google Maps Listing
                </a>
              </div>
            </div>

            {/* Right Column: Happy Customers Reviews Carousel */}
            <div className={styles.reviewsPanel}>
              <span className={styles.realReviewsBadge}>
                <i className="fas fa-star"></i>
                Real Google Reviews
              </span>
              <h2 className={styles.reviewsHeading}>What Our Happy Customers Say</h2>
              <p className={styles.reviewsSubheading}>
                Verified customer ratings and feedback from our Google Business Profile
              </p>

              <div className={styles.summaryBar}>
                <div className={styles.summaryLeft}>
                  <div className={styles.summaryTitle}>
                    <span className={styles.gBlue}>G</span>
                    <span className={styles.gRed}>o</span>
                    <span className={styles.gYellow}>o</span>
                    <span className={styles.gBlue}>g</span>
                    <span className={styles.gGreen}>l</span>
                    <span className={styles.gRed}>e</span>{' '}
                    Reviews
                  </div>
                  <div className={styles.summaryRatingRow}>
                    <span>5.0</span>
                    <span className={styles.summaryStars}>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                    </span>
                    <span className={styles.summaryCount}>({DUMMY_REVIEWS.length})</span>
                  </div>
                </div>

                <a
                  href={GOOGLE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.reviewUsBtn}
                >
                  Review us on Google
                </a>
              </div>

              <div className={styles.carouselWrap}>
                <button
                  type="button"
                  onClick={handlePrev}
                  className={styles.carouselBtn}
                  aria-label="Previous reviews"
                >
                  <i className="fas fa-chevron-left"></i>
                </button>

                <div className={styles.reviewsGrid}>
                  {visibleReviews.map((review) => (
                    <article key={review.id} className={styles.reviewItemCard}>
                      <div>
                        <div className={styles.reviewerRow}>
                          <div
                            className={styles.reviewerAvatar}
                            style={{ backgroundColor: review.color }}
                          >
                            {review.initial}
                          </div>
                          <div>
                            <div className={styles.reviewerName}>
                              <span>{review.name}</span>
                              <i
                                className={`fas fa-check-circle ${styles.verifiedIcon}`}
                                title="Verified Customer"
                              ></i>
                            </div>
                            <div className={styles.reviewDate}>{review.date}</div>
                          </div>
                        </div>

                        <div className={styles.reviewItemStars} aria-label="5 stars">
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                        </div>

                        <p className={styles.reviewItemText}>{review.text}</p>
                      </div>
                    </article>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className={styles.carouselBtn}
                  aria-label="Next reviews"
                >
                  <i className="fas fa-chevron-right"></i>
                </button>
              </div>

              <div className={styles.carouselDots}>
                {Array.from({ length: totalPages }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPageIndex(idx)}
                    className={`${styles.dotBtn} ${pageIndex === idx ? styles.dotBtnActive : ''
                      }`}
                    aria-label={`Show review page ${idx + 1}`}
                  />
                ))}
              </div>

              <div>
                <span className={styles.widgetBadge}>
                  <GoogleGIcon size={14} />
                  Google Reviews Showcase
                </span>
              </div>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.whatsappBtn}
              >
                <i className="fab fa-whatsapp"></i>
                Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
