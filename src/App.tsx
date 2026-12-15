import { useEffect } from 'react';
import { Route, Routes, useLocation, useParams } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { RequireAuth } from './components/RequireAuth';
import { AboutPage, HelpPage, PrivacyPage } from './pages/InfoPages';
import { BookingsPage } from './pages/BookingsPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CheckoutSuccessPage } from './pages/CheckoutSuccessPage';
import { DestinationPage } from './pages/DestinationPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SearchPage } from './pages/SearchPage';
import { SignInPage } from './pages/SignInPage';
import { SignUpPage } from './pages/SignUpPage';
import { TripPage } from './pages/TripPage';
import { AuthProvider } from './state/auth';
import { ToastProvider } from './state/toasts';
import { TripProvider } from './state/trip';

function DestinationRoute() {
  const { slug } = useParams();
  return <DestinationPage key={slug} />;
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <TripProvider>
        <ToastProvider>
          <ScrollToTop />
          <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
            Skip to content
          </a>
          <Header />
          <main id="main" tabIndex={-1}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/destinations/:slug" element={<DestinationRoute />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/trip" element={<TripPage />} />
              <Route path="/sign-in" element={<SignInPage />} />
              <Route path="/sign-up" element={<SignUpPage />} />
              <Route path="/checkout" element={<RequireAuth><CheckoutPage /></RequireAuth>} />
              <Route path="/checkout/success/:reference" element={<RequireAuth><CheckoutSuccessPage /></RequireAuth>} />
              <Route path="/bookings" element={<RequireAuth><BookingsPage /></RequireAuth>} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/help" element={<HelpPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </ToastProvider>
      </TripProvider>
    </AuthProvider>
  );
}
