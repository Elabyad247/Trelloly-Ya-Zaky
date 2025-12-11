export const TASK_STATUSES = ['To Do', 'In Progress', 'Done'];

export const getStatusColors = (status) => {
  const statusMap = {
    'Done': { bg: 'var(--status-done)', text: 'var(--status-done-text)' },
    'In Progress': { bg: 'var(--status-progress)', text: 'var(--status-progress-text)' },
    'To Do': { bg: 'var(--status-todo)', text: 'var(--status-todo-text)' }
  };
  return statusMap[status] || statusMap['To Do'];
};

export const filterTasksByStatus = (tasks, status) => {
  return tasks.filter(t => t.status === status);
};

export const groupTasksByStatus = (tasks) => {
  return {
    todo: tasks.filter(t => t.status === 'To Do'),
    inProgress: tasks.filter(t => t.status === 'In Progress'),
    done: tasks.filter(t => t.status === 'Done')
  };
};

export const searchTasks = (tasks, query) => {
  if (!query) return tasks;
  const lowerQuery = query.toLowerCase();
  return tasks.filter(task => 
    task.title.toLowerCase().includes(lowerQuery) || 
    (task.description && task.description.toLowerCase().includes(lowerQuery))
  );
};

export const handleInputChange = (setFormData, field, value) => {
  setFormData(prev => ({ ...prev, [field]: value }));
};

