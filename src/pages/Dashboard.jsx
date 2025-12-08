import { useData } from '../context/DataContext';
import ProjectCard from '../components/ProjectCard';
import { Link } from 'react-router-dom';
import { primaryButtonStyle, primaryButtonHover, primaryButtonLeave } from '../utils/styles';
import { loadingStyle, emptyStateStyle } from '../utils/formStyles';

export default function Dashboard() {
  const { projects, getProjectTasks, loading } = useData();

  if (loading) {
    return <div style={loadingStyle}>Loading Projects...</div>;
  }

  return (
    <div>
      {/* Header Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '2rem', color: 'var(--text-main)' }}>My Projects</h1>
        </div>
        
        <Link to="/add-project" style={{ ...primaryButtonStyle, display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          onMouseEnter={primaryButtonHover}
          onMouseLeave={primaryButtonLeave}
        >
          <span>+</span> New Project
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
        {projects.map(project => (
          <ProjectCard key={project.id} project={project} taskCount={getProjectTasks(project.id).length} />
        ))}
      </div>
      
      {projects.length === 0 && (
        <div style={emptyStateStyle}>
          <h3>No projects yet</h3>
          <p>Create your first project to get started!</p>
        </div>
      )}
    </div>
  );
}
