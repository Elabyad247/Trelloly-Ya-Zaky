import { Outlet, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { navLinkStyle, navLinkHover, navLinkLeave } from '../utils/styles';
import { themeToggleStyle, themeToggleHover, themeToggleLeave } from '../utils/formStyles';

export default function Layout() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navbar */}
      <nav style={{
        backgroundColor: 'var(--bg-surface)',
        padding: '1rem 2rem',
        borderBottom: '1px solid var(--border)',
        boxShadow: 'var(--shadow-sm)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(10px)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" style={{ 
            textDecoration: 'none', 
            color: 'var(--text-main)', 
            fontSize: '1.5rem', 
            fontWeight: 700,
            transition: 'color 0.2s ease'
          }}>
            Trelloly Ya Zaky
          </Link>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Link to="/" style={navLinkStyle} onMouseEnter={navLinkHover} onMouseLeave={navLinkLeave}>
              Dashboard
            </Link>
            <Link to="/add-project" style={navLinkStyle} onMouseEnter={navLinkHover} onMouseLeave={navLinkLeave}>
              Add Project
            </Link>
            <Link to="/add-task" style={navLinkStyle} onMouseEnter={navLinkHover} onMouseLeave={navLinkLeave}>
              Add Task
            </Link>
            <button
              onClick={toggleTheme}
              style={themeToggleStyle}
              onMouseEnter={themeToggleHover}
              onMouseLeave={themeToggleLeave}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main style={{ 
        flex: 1, 
        padding: '2rem', 
        maxWidth: '1200px', 
        width: '100%', 
        margin: '0 auto',
        boxSizing: 'border-box'
      }}>
        <Outlet />
      </main>
    </div>
  );
}

