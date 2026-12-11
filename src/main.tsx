import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import App from './App.tsx';
import PrivacyPolicy from './PrivacyPolicy.tsx';
import TermsOfService from './TermsOfService.tsx';
import FreeGuide from './FreeGuide.tsx';
import CaseStudyPage from './CaseStudyPage.tsx';
import Work from './Work.tsx';
import About from './About.tsx';
import Services from './Services.tsx';
import Contact from './Contact.tsx';
import DentalLabGuide from './DentalLabGuide.tsx';
import { EXTERNAL_DENTAL_URL } from './components/StudioNav.tsx';
import './index.css';

function DentalRedirect() {
  useEffect(() => {
    window.location.replace(EXTERNAL_DENTAL_URL);
  }, []);
  return null;
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant'
    });
  }, [pathname, hash]);

  return null;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/work" element={<Work />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dental" element={<DentalRedirect />} />
        <Route path="/dental/*" element={<DentalRedirect />} />
        <Route path="/case-study/:slug" element={<CaseStudyPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/free-guide" element={<FreeGuide />} />
        <Route path="/free-guide/dental-lab" element={<DentalLabGuide />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
