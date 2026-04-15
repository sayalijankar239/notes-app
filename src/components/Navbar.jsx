import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const navStyle = {
    background: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    padding: '0 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '60px',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
  };

  const logoStyle = {
    fontSize: '20px',
    fontWeight: '700',
    color: '#6366f1',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  };

  const linkStyle = {
    padding: '8px 16px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#64748b',
    transition: 'all 0.2s',
  };

  const activeLinkStyle = {
    ...linkStyle,
    background: '#e0e7ff',
    color: '#4f46e5',
  };

  return (
    <nav style={navStyle}>
      <div style={logoStyle}>
        <span>📝</span>
        <span>NotesApp</span>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <NavLink
          to="/"
          style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}
        >
          My Notes
        </NavLink>
        <NavLink
          to="/posts"
          style={({ isActive }) => (isActive ? activeLinkStyle : linkStyle)}
        >
          API Posts
        </NavLink>
      </div>
    </nav>
  );
}