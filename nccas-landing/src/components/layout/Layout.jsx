import Header from './Header';
import Footer from './Footer';

const Layout = ({ children, isHome = true }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header isHome={isHome} />
      <main id="main" style={{ flex: 1 }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
