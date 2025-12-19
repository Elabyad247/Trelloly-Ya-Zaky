export const formContainerStyle = {
  maxWidth: '600px',
  margin: '0 auto',
  backgroundColor: 'var(--bg-surface)',
  padding: '2rem',
  borderRadius: 'var(--radius)',
  boxShadow: 'var(--shadow-sm)',
  border: '1px solid var(--border)'
};

export const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem'
};

export const labelStyle = {
  display: 'block',
  marginBottom: '0.5rem',
  fontWeight: 600,
  color: 'var(--text-main)',
  fontSize: '0.9rem'
};

export const inputStyle = {
  width: '100%',
  padding: '0.75rem',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  fontSize: '1rem',
  backgroundColor: 'var(--bg-body)'
};

export const textareaStyle = {
  ...inputStyle,
  minHeight: '120px',
  fontFamily: 'inherit',
  resize: 'vertical'
};

export const cardStyle = {
  backgroundColor: 'var(--bg-surface)',
  padding: '1.5rem',
  borderRadius: 'var(--radius)',
  boxShadow: 'var(--shadow-sm)',
  border: '1px solid var(--border)',
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
  transition: 'all 0.2s ease',
  height: '100%'
};

export const cardHover = (e) => {
  e.currentTarget.style.transform = 'translateY(-2px)';
  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
  e.currentTarget.style.borderColor = 'var(--border-hover)';
};

export const cardLeave = (e) => {
  e.currentTarget.style.transform = 'translateY(0)';
  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
  e.currentTarget.style.borderColor = 'var(--border)';
};

export const taskCardStyle = {
  backgroundColor: 'var(--bg-surface)',
  padding: '1rem',
  borderRadius: 'var(--radius)',
  boxShadow: 'var(--shadow-sm)',
  border: '1px solid var(--border)',
  marginBottom: '0.75rem',
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  cursor: 'move',
  transition: 'all 0.2s ease'
};

export const taskCardHover = (e) => {
  if (e.currentTarget.style.opacity !== '0.5') {
    e.currentTarget.style.borderColor = 'var(--border-hover)';
    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
  }
};

export const taskCardLeave = (e) => {
  if (e.currentTarget.style.opacity !== '0.5') {
    e.currentTarget.style.borderColor = 'var(--border)';
    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
  }
};

export const deleteButtonStyle = {
  padding: '0.4rem 0.75rem',
  fontSize: '0.75rem',
  borderRadius: 'calc(var(--radius) / 2)',
  border: '1px solid rgba(220, 53, 69, 0.5)',
  backgroundColor: 'var(--bg-body)',
  color: 'rgba(220, 53, 69, 0.9)',
  cursor: 'pointer',
  fontWeight: 500,
  marginLeft: 'auto',
  transition: 'all 0.2s ease'
};

export const deleteButtonHover = (e) => {
  e.currentTarget.style.backgroundColor = 'rgba(220, 53, 69, 0.1)';
  e.currentTarget.style.borderColor = 'rgba(220, 53, 69, 0.8)';
  e.currentTarget.style.color = 'rgba(220, 53, 69, 1)';
};

export const deleteButtonLeave = (e) => {
  e.currentTarget.style.backgroundColor = 'var(--bg-body)';
  e.currentTarget.style.borderColor = 'rgba(220, 53, 69, 0.5)';
  e.currentTarget.style.color = 'rgba(220, 53, 69, 0.9)';
};

export const statusBadgeStyle = {
  display: 'inline-block',
  padding: '0.35rem 0.85rem',
  borderRadius: 'calc(var(--radius) / 2)',
  fontSize: '0.75rem',
  fontWeight: 600,
  width: 'fit-content',
  textTransform: 'uppercase',
  letterSpacing: '0.5px'
};

export const headingStyle = {
  margin: 0,
  color: 'var(--text-main)',
  fontWeight: 600
};

export const textMutedStyle = {
  margin: 0,
  color: 'var(--text-muted)',
  fontSize: '0.9rem'
};

export const searchInputStyle = {
  padding: '0.6rem 1rem',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--bg-surface)',
  color: 'var(--text-main)',
  fontSize: '0.9rem',
  minWidth: '200px',
  transition: 'all 0.2s ease'
};

export const themeToggleStyle = {
  padding: '0.5rem 0.75rem',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--bg-surface)',
  color: 'var(--text-main)',
  cursor: 'pointer',
  fontSize: '0.9rem',
  fontWeight: 500,
  transition: 'all 0.2s ease',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

export const themeToggleHover = (e) => {
  e.currentTarget.style.backgroundColor = 'var(--hover-bg)';
  e.currentTarget.style.borderColor = 'var(--border-hover)';
};

export const themeToggleLeave = (e) => {
  e.currentTarget.style.backgroundColor = 'var(--bg-surface)';
  e.currentTarget.style.borderColor = 'var(--border)';
};

export const loadingStyle = {
  display: 'flex',
  justifyContent: 'center',
  padding: '4rem',
  color: 'var(--text-muted)'
};

export const emptyStateStyle = {
  textAlign: 'center',
  padding: '4rem',
  color: 'var(--text-muted)',
  backgroundColor: 'var(--bg-surface)',
  borderRadius: 'var(--radius)'
};

export const columnStyle = {
  flex: 1,
  minWidth: '280px',
  borderRadius: 'var(--radius)',
  padding: '1rem',
  display: 'flex',
  flexDirection: 'column',
  transition: 'all 0.2s ease'
};

export const columnHeaderStyle = {
  marginBottom: '1rem',
  paddingBottom: '0.75rem',
  borderBottom: '2px solid var(--border)'
};

export const emptyColumnStyle = {
  textAlign: 'center',
  padding: '2rem 1rem',
  color: 'var(--text-muted)',
  fontSize: '0.9rem'
};

