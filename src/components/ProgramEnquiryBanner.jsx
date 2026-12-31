import React from 'react';
import { Mail } from 'lucide-react';

export default function ProgramEnquiryBanner({ children }) {
  return (
    <div className="v6-cta-card">
      <span className="eyebrow">
        Ready to Advance?
      </span>
      <h2 className="v6-cta-title">Ready to take your next professional step?</h2>
      <p className="v6-cta-lead">
        Request the detailed syllabus, fees, eligibility and upcoming batch information.
      </p>
      <div className="v6-cta-buttons">
        {children}
        <a href="mailto:support@icostacademy.com" className="v6-cta-email-link">
          <Mail size={16} />
          <span>Speak to a program advisor · support@icostacademy.com</span>
        </a>
      </div>
    </div>
  );
}
