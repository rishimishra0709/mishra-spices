/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AppProvider, useApp } from './context/AppContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProductsPage } from './pages/ProductsPage';
import { QualityPage } from './pages/QualityPage';
import { RecipesPage } from './pages/RecipesPage';
import { TermsPage } from './pages/TermsPage';
import { WholesalePage } from './pages/WholesalePage';

function PageRouter() {
  const { route } = useApp();

  switch (route) {
    case '/about':
      return <AboutPage />;
    case '/products':
      return <ProductsPage />;
    case '/quality':
      return <QualityPage />;
    case '/recipes':
      return <RecipesPage />;
    case '/wholesale':
      return <WholesalePage />;
    case '/contact':
      return <ContactPage />;
    case '/faq':
      return <FaqPage />;
    case '/privacy':
      return <PrivacyPage />;
    case '/terms':
      return <TermsPage />;
    case '/disclaimer':
      return <DisclaimerPage />;
    case '/404':
      return <NotFoundPage />;
    case '/':
    default:
      return <HomePage />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <div className="flex min-h-screen flex-col bg-[#F8F7F2] text-[#1F2420]">
        <Navbar />
        <main className="flex-1">
          <PageRouter />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </AppProvider>
  );
}
