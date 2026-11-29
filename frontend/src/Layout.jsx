
import { Outlet } from 'react-router-dom';
import NavBar from './components/NavBar';

function Layout() {
  return (
    <div className="app-layout">
      <div className="site-shell">
        <NavBar />
        <main>
          <Outlet />
        </main>
      </div>

      <footer className="footer">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">ISGS TLEMMNA ✳</div>
            <p>A community made by ISGS students, for ISGS students.</p>
          </div>

          <p>© {new Date().getFullYear()} ISGS TLEMMNA</p>
        </div>
      </footer>
    </div>
  );
}

export default Layout;
