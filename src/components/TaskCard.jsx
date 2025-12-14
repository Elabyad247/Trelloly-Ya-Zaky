import { useData } from '../context/DataContext';
import { secondaryButtonStyle, secondaryButtonHover, secondaryButtonLeave } from '../utils/styles';
import { taskCardStyle, taskCardHover, taskCardLeave, deleteButtonStyle, deleteButtonHover, deleteButtonLeave, statusBadgeStyle, headingStyle } from '../utils/formStyles';
import { getStatusColors, TASK_STATUSES } from '../utils/helpers';

export default function TaskCard({ task }) {
  const { moveTask, deleteTask } = useData();
  const statusColors = getStatusColors(task.status);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
    }
  };

  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('taskId', task.id.toString());
        e.currentTarget.style.opacity = '0.5';
      }}
      onDragEnd={(e) => {
        e.currentTarget.style.opacity = '1';
      }}
      style={taskCardStyle}
      onMouseEnter={taskCardHover}
      onMouseLeave={taskCardLeave}
    >
      <h3 style={{ ...headingStyle, fontSize: '1rem' }}>{task.title}</h3>
      
      {task.description && (
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: '1.4' }}>
          {task.description}
        </p>
      )}

      <div style={{ ...statusBadgeStyle, backgroundColor: statusColors.bg, color: statusColors.text }}>
        {task.status}
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
        {TASK_STATUSES.filter(status => status !== task.status).map(status => (
          <button
            key={status}
            onClick={() => moveTask(task.id, status)}
            style={{ ...secondaryButtonStyle, padding: '0.4rem 0.75rem', fontSize: '0.75rem', backgroundColor: 'var(--bg-body)' }}
            onMouseEnter={secondaryButtonHover}
            onMouseLeave={secondaryButtonLeave}
          >
            Move to {status}
          </button>
        ))}
        <button
          onClick={handleDelete}
          style={deleteButtonStyle}
          onMouseEnter={deleteButtonHover}
          onMouseLeave={deleteButtonLeave}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

