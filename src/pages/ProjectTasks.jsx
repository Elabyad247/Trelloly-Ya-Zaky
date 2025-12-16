import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import Column from '../components/Column';
import { primaryButtonStyle, primaryButtonHover, primaryButtonLeave } from '../utils/styles';
import { searchTasks, groupTasksByStatus, TASK_STATUSES } from '../utils/helpers';
import { searchInputStyle, loadingStyle } from '../utils/formStyles';

export default function ProjectTasks() {
  const { id } = useParams();
  const { projects, getProjectTasks, loading } = useData();
  const [searchQuery, setSearchQuery] = useState('');

  if (loading) return <div style={loadingStyle}>Loading Board...</div>;

  const project = projects.find(p => p.id === Number(id));
  const tasks = getProjectTasks(id);

  if (!project) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Project Not Found</h2>
        <Link to="/" style={{ color: 'var(--primary)' }}>Return to Dashboard</Link>
      </div>
    );
  }

  const filteredTasks = searchTasks(tasks, searchQuery);
  const { todo, inProgress, done } = groupTasksByStatus(filteredTasks);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header with Breadcrumbs */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            <Link to="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Projects</Link> 
            <span>/</span> 
            <span>{project.title}</span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
                <h1 style={{ margin: 0, fontSize: '1.8rem', color: 'var(--text-main)' }}>{project.title}</h1>
                <p style={{ margin: '0.5rem 0 0', color: 'var(--text-muted)' }}>{project.description}</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={searchInputStyle}
              />
              <Link to="/add-task" style={{ ...primaryButtonStyle, padding: '0.6rem 1.2rem' }}
                onMouseEnter={primaryButtonHover}
                onMouseLeave={primaryButtonLeave}
              >
                + Add Task
              </Link>
            </div>
        </div>
      </div>

      {/* Board Columns Area */}
      <div style={{ 
        display: 'flex', 
        gap: '1.5rem', 
        overflowX: 'auto',
        paddingBottom: '1rem',
        alignItems: 'flex-start',
        flex: 1
      }}>
        <Column title={TASK_STATUSES[0]} status={TASK_STATUSES[0]} tasks={todo} />
        <Column title={TASK_STATUSES[1]} status={TASK_STATUSES[1]} tasks={inProgress} />
        <Column title={TASK_STATUSES[2]} status={TASK_STATUSES[2]} tasks={done} />
      </div>
    </div>
  );
}
