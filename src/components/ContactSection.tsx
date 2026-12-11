import React, { useState } from 'react';
import { Calendar, ArrowUpRight } from 'lucide-react';
import { ProHeaderLine } from './ProHeaderLine';

export function ContactSection() {
  const [contactTab, setContactTab] = useState<'quote' | 'call'>('quote');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    budget: '',
    services: [] as string[],
  });

  const handleServiceToggle = (service: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 pw-gutter" style={{ background: 'var(--main-grey)' }}>
      <div className="max-w-6xl mx-auto">

        <ProHeaderLine className="pw-f-contact-title" style={{ margin: '0 0 20px' }}>
          <span>LET'S WORK TOGETHER</span>
        </ProHeaderLine>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mt-12">
          {/* Left: CTA copy */}
          <div className="lg:col-span-4 fade-in-up">
            <h2
              className="pw-title mb-8"
              style={{ fontSize: 'clamp(40px, 5.5vw, 96px)' }}
            >
              Ready to<br />
              <em className="pw-italic" style={{ color: '#888' }}>Get started</em>
            </h2>
            <p className="pw-body" style={{ fontSize: '18px', color: '#666', lineHeight: 1.6 }}>
              No sales pitch — just honest advice on whether we're the right fit.
            </p>
            <div className="mt-10 pt-8" style={{ borderTop: '1px solid rgba(0,0,0,0.12)' }}>
              <div className="pw-label mb-3" style={{ opacity: 0.45 }}>DIRECT EMAIL</div>
              <a
                href="mailto:info@ideom.io"
                className="pw-section-title inline-flex items-center gap-2 hover:opacity-60 transition-opacity"
                style={{ fontSize: 'clamp(20px, 2vw, 26px)', color: 'var(--main-black)', textDecoration: 'none' }}
              >
                info@ideom.io →
              </a>
            </div>
          </div>

          {/* Right: form / booking */}
          <div className="lg:col-span-8 fade-in-up" data-fade-delay="0.15">
            {/* Tabs */}
            <div className="flex gap-8 mb-10" style={{ borderBottom: 'var(--border-heavy)' }}>
              {(['quote', 'call'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setContactTab(tab)}
                  className="pw-section-title pb-4"
                  style={{
                    fontSize: 'clamp(18px, 2vw, 28px)',
                    background: 'none',
                    border: 'none',
                    borderBottom: contactTab === tab ? '4px solid #000' : '4px solid transparent',
                    marginBottom: '-4px',
                    opacity: contactTab === tab ? 1 : 0.3,
                    cursor: 'pointer',
                    transition: 'var(--main-easing)',
                    outline: 'none',
                  }}
                >
                  {tab === 'quote' ? 'Request a quote' : 'Book a free call'}
                </button>
              ))}
            </div>

            {contactTab === 'quote' ? (
              submitted ? (
                <div className="py-12" style={{ borderBottom: 'var(--border-heavy)' }}>
                  <h3 className="pw-section-title mb-4" style={{ fontSize: 'clamp(28px, 3vw, 42px)' }}>
                    Message received.
                  </h3>
                  <p className="pw-body mb-8" style={{ fontSize: '18px', color: '#666' }}>
                    Thanks, {formData.name || 'friend'}. We'll review your note and get back to you within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', message: '', budget: '', services: [] });
                    }}
                    className="pw-nav px-6 py-3"
                    style={{ border: '2px solid #000', background: 'transparent', cursor: 'pointer' }}
                  >
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="pw-form-row">
                    <label className="pw-label pt-3">NAME</label>
                    <input
                      type="text"
                      required
                      placeholder="Full name"
                      value={formData.name}
                      onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                    />
                  </div>
                  <div className="pw-form-row">
                    <label className="pw-label pt-3">EMAIL</label>
                    <input
                      type="email"
                      required
                      placeholder="Business email"
                      value={formData.email}
                      onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                    />
                  </div>
                  <div className="pw-form-row">
                    <label className="pw-label pt-3">MESSAGE</label>
                    <textarea
                      required
                      placeholder="Tell us about your project"
                      value={formData.message}
                      onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                    />
                  </div>
                  <div className="pw-form-row">
                    <label className="pw-label pt-3">BUDGET</label>
                    <select
                      required
                      aria-label="Budget range"
                      value={formData.budget}
                      onChange={(e) => setFormData((p) => ({ ...p, budget: e.target.value }))}
                      style={{
                        padding: 0,
                        border: 'none',
                        outline: 'none',
                        fontSize: '28px',
                        fontFamily: 'var(--main-text-fam)',
                        background: 'transparent',
                        textAlign: 'right',
                        cursor: 'pointer',
                        appearance: 'none',
                      }}
                    >
                      <option value="">Select...</option>
                      <option value="5k-10k">$5K – $10K</option>
                      <option value="10k-25k">$10K – $25K</option>
                      <option value="25k-50k">$25K – $50K</option>
                      <option value="50k+">$50K +</option>
                    </select>
                  </div>

                  <div className="mt-8 mb-10">
                    <div className="pw-label mb-6" style={{ opacity: 0.5 }}>HOW CAN WE HELP</div>
                    <div className="flex flex-wrap gap-3">
                      {['Ads', 'AI SEO', 'SEO', 'Email', 'P/R', 'Brand Strategy'].map((service) => (
                        <button
                          key={service}
                          type="button"
                          onClick={() => handleServiceToggle(service)}
                          className="pw-nav"
                          style={{
                            padding: '10px 20px',
                            border: formData.services.includes(service) ? '2px solid #000' : '2px solid rgba(0,0,0,0.2)',
                            background: formData.services.includes(service) ? '#000' : 'transparent',
                            color: formData.services.includes(service) ? '#fff' : '#000',
                            cursor: 'pointer',
                            transition: 'var(--main-easing-fast)',
                            outline: 'none',
                          }}
                        >
                          {service}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ borderTop: 'var(--border-heavy)', paddingTop: '30px', marginTop: '10px' }}>
                    <button type="submit" className="pw-submit-btn">Send message →</button>
                  </div>
                </form>
              )
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="pw-section-title mb-4" style={{ fontSize: '28px' }}>No sales pitch</h3>
                  <p className="pw-body" style={{ fontSize: '18px', color: '#666' }}>
                    Just honest advice on whether we're the right fit. Let's bring your vision to life!
                  </p>
                </div>
                <div className="flex flex-col gap-4">
                  {[
                    { label: '15 Min Meeting', sub: 'Quick alignment call', href: 'https://portal.ideom.io/widget/booking/gDSNwtHTHOesH52PujCg' },
                    { label: '30 Min Meeting', sub: 'Deep dive strategy', href: 'https://portal.ideom.io/widget/booking/XfvzSstcxxqp36Zr2e6h' },
                  ].map(({ label, sub, href }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-5 no-underline transition-all"
                      style={{ borderBottom: 'var(--border-heavy)', textDecoration: 'none' }}
                    >
                      <div className="flex items-center gap-4">
                        <div style={{ width: 48, height: 48, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Calendar className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="pw-section-title" style={{ fontSize: '22px' }}>{label}</div>
                          <div className="pw-label" style={{ opacity: 0.4, marginTop: 4 }}>{sub}</div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
