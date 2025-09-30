import Header from './header';
import Footer from './footer';

const Layout = ({ children }) => {
  return (
    <div>
      <Header />
      <main style={{ padding: '1rem' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
