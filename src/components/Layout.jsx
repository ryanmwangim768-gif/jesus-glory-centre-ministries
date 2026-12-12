import { useLocation } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import BackToTop from './BackToTop.jsx';
import ScrollManager from './ScrollManager.jsx';

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="site-shell">
      <ScrollManager />
      <Header />
      <main id="main-content" className="page-transition" key={location.pathname}>
        {children}
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
