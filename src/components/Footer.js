import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        
        {/* Column 1: Brand & SEO */}
        <div className="footer-col footer-brand">
          <Link href="/" className="footer-logo">
            <img src="/logo-01.webp" alt="Bhawani Machines Logo" title="Bhawani Machines Logo" />
          </Link>
          <p className="seo-description">
            Bhawani Machines is a leading manufacturer of premium Industrial Food Processing and Packaging Machinery in Pune, India. We deliver reliable and customized plant solutions.
          </p>
          <div className="footer-social">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
            <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-col footer-links">
          <h4>Quick Links</h4>
          <nav aria-label="Footer Navigation">
            <ul>
              <li><Link href="/"><i className="fas fa-angle-right"></i> Home</Link></li>
              <li><Link href="/about"><i className="fas fa-angle-right"></i> About Us</Link></li>
              <li><Link href="/customer-reviews"><i className="fas fa-angle-right"></i> Customer Reviews</Link></li>
              <li><Link href="/products"><i className="fas fa-angle-right"></i> Products</Link></li>
              <li><Link href="/gallery"><i className="fas fa-angle-right"></i> Gallery</Link></li>
              <li><Link href="/contact"><i className="fas fa-angle-right"></i> Contact Us</Link></li>
              <li><Link href="/contact"><i className="fas fa-angle-right"></i> Get a Quote</Link></li>
            </ul>
          </nav>
        </div>

        {/* Column 3: Contact Details & Reviews */}
        <div className="footer-col footer-contact">
          <h4>Contact Details</h4>
          <address>
            <p><i className="fas fa-map-marker-alt"></i> <span>Ambegaon Bk., Dalvinagar, Katraj-Narhe Road, Pune – 411046</span></p>
            <p><i className="fas fa-envelope"></i> <a href="https://mail.google.com/mail/?view=cm&fs=1&to=info@bhawanimachines.com" target="_blank" rel="noopener noreferrer">info@bhawanimachines.com</a></p>
            <p><i className="fas fa-phone"></i> <a href="tel:+917038300451">+91 7038300451</a></p>
          </address>
          <div className="google-review-btn-container">
            <a 
              href="https://www.google.com/maps/place/BHAWANI+MACHINES/@18.4496846,73.8408077,662m/data=!3m1!1e3!4m8!3m7!1s0x3bc29581d19b7859:0xe3610222a5eb9ba!8m2!3d18.4496846!4d73.8408077!9m1!1b1!16s%2Fg%2F11zj37cqk7?entry=ttu&g_ep=EgoyMDI2MTAyOC4wIKXMDSoASAFQAw%3D%3D" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn google-review-btn"
            >
              <i className="fab fa-google"></i> Write a Review
            </a>
          </div>
        </div>

        {/* Column 4: Map */}
        <div className="footer-col footer-map">
          <h4>Find Us Here</h4>
          <div className="map-responsive">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2882.9145713157313!2d73.8408077!3d18.449684599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc29581d19b7859%3A0xe3610222a5eb9ba!2sBHAWANI%20MACHINES!5e1!3m2!1sen!2sin!4v1793443282430!5m2!1sen!2sin" 
              width="100%" 
              height="200" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="strict-origin-when-cross-origin"
              title="Google Maps Location of Bhawani Machines in Pune"
            ></iframe>
          </div>
        </div>

      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Bhawani Machines. All Rights Reserved.</p>
          <p style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span>Developed by</span>
            <a
              href="https://mindaxisinnovation.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MindAxis Innovation Pvt Ltd."
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                background: '#ffffff',
                padding: '4px 10px',
                borderRadius: '6px',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
                lineHeight: 0,
              }}
            >
              <img
                src="/images/mindaxis-logo.webp"
                alt="MindAxis Innovation Pvt Ltd."
                style={{ height: '28px', width: 'auto', display: 'block' }}
              />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

