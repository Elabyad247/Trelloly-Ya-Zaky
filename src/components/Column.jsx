import { useState } from 'react';
import TaskCard from './TaskCard';
import { useData } from '../context/DataContext';
import { columnStyle, columnHeaderStyle, emptyColumnStyle, headingStyle } from '../utils/formStyles';

export default function Column({ title, status, tasks }) {
  const { moveTask } = useData();
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => setIsDraggingOver(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const taskId = parseInt(e.dataTransfer.getData('taskId'));
    if (taskId) moveTask(taskId, status);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{
        ...columnStyle,
        backgroundColor: isDraggingOver ? 'var(--hover-overlay)' : 'var(--bg-surface)',
        border: isDraggingOver ? '2px dashed var(--primary)' : '1px solid var(--border)'
      }}
    >
      <div style={columnHeaderStyle}>
        <h2 style={{ ...headingStyle, fontSize: '1.1rem' }}>{title}</h2>
        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', minHeight: '200px' }}>
        {tasks.length === 0 ? (
          <div style={emptyColumnStyle}>No tasks</div>
        ) : (
          tasks.map(task => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
}

