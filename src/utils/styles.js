export const navLinkStyle = {
  textDecoration: 'none',
  color: 'var(--text-muted)',
  fontWeight: 500,
  padding: '0.5rem 0.75rem',
  borderRadius: 'var(--radius)',
  transition: 'all 0.2s ease'
};

export const navLinkHover = (e) => {
  e.currentTarget.style.color = 'var(--text-main)';
  e.currentTarget.style.backgroundColor = 'var(--hover-bg)';
};

export const navLinkLeave = (e) => {
  e.currentTarget.style.color = 'var(--text-muted)';
  e.currentTarget.style.backgroundColor = 'transparent';
};

export const primaryButtonStyle = {
  backgroundColor: 'var(--primary)',
  color: '#ffffff',
  padding: '0.75rem 1.5rem',
  borderRadius: 'var(--radius)',
  fontWeight: 600,
  boxShadow: 'var(--shadow-sm)',
  textDecoration: 'none',
  transition: 'all 0.2s ease',
  border: 'none',
  cursor: 'pointer'
};

export const primaryButtonHover = (e) => {
  e.currentTarget.style.backgroundColor = 'var(--primary-hover)';
  e.currentTarget.style.transform = 'translateY(-1px)';
  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
};

export const primaryButtonLeave = (e) => {
  e.currentTarget.style.backgroundColor = 'var(--primary)';
  e.currentTarget.style.transform = 'translateY(0)';
  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
};

export const secondaryButtonStyle = {
  backgroundColor: 'transparent',
  color: 'var(--text-muted)',
  padding: '0.75rem 2rem',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  fontWeight: 600,
  fontSize: '1rem',
  transition: 'all 0.2s ease',
  cursor: 'pointer'
};

export const secondaryButtonHover = (e) => {
  e.currentTarget.style.backgroundColor = 'var(--hover-bg)';
  e.currentTarget.style.borderColor = 'var(--border-hover)';
  e.currentTarget.style.color = 'var(--text-main)';
};

export const secondaryButtonLeave = (e) => {
  e.currentTarget.style.backgroundColor = 'transparent';
  e.currentTarget.style.borderColor = 'var(--border)';
  e.currentTarget.style.color = 'var(--text-muted)';
};

