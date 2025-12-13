import { Link } from 'react-router-dom';
import { primaryButtonStyle, primaryButtonHover, primaryButtonLeave } from '../utils/styles';
import { cardStyle, cardHover, cardLeave, headingStyle } from '../utils/formStyles';

export default function ProjectCard({ project, taskCount }) {
  return (
    <div style={cardStyle} onMouseEnter={cardHover} onMouseLeave={cardLeave}>
      <h2 style={{ ...headingStyle, fontSize: '1.25rem' }}>{project.title}</h2>
      <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', flex: 1 }}>
        {project.description || 'No description available.'}
      </p>

      {/* Task Count */}
      <div style={{ 
        color: 'var(--text-muted)', 
        fontSize: '0.85rem',
        fontWeight: 500,
        padding: '0.5rem 0.75rem',
        backgroundColor: 'var(--bg-body)',
        borderRadius: 'calc(var(--radius) / 2)',
        width: 'fit-content'
      }}>
        {taskCount} {taskCount === 1 ? 'task' : 'tasks'}
      </div>

      <Link 
        to={`/project/${project.id}`}
        style={{ ...primaryButtonStyle, textAlign: 'center', fontSize: '0.9rem', display: 'block', padding: '0.75rem 1rem' }}
        onMouseEnter={primaryButtonHover}
        onMouseLeave={primaryButtonLeave}
      >
        View Tasks
      </Link>
    </div>
  );
}

