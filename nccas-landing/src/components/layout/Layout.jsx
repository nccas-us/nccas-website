import Header from './Header';
import Footer from './Footer';

const Layout = ({ children, activeNavId }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <a href="#main" className="skip-link">
        Skip to main content
      </a>
      <Header activeNavId={activeNavId} />
      <main id="main" style={{ flex: 1 }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
