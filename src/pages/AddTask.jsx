import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { primaryButtonStyle, primaryButtonHover, primaryButtonLeave, secondaryButtonStyle, secondaryButtonHover, secondaryButtonLeave } from '../utils/styles';
import { formContainerStyle, formStyle, labelStyle, inputStyle, textareaStyle } from '../utils/formStyles';
import { handleInputChange, TASK_STATUSES } from '../utils/helpers';

export default function AddTask() {
  const navigate = useNavigate();
  const { addTask, projects, loading } = useData();
  const [formData, setFormData] = useState({ title: '', description: '', projectId: '', status: TASK_STATUSES[0] });

  useEffect(() => {
    if (projects.length > 0 && !formData.projectId) {
      setFormData(prev => ({ ...prev, projectId: projects[0].id }));
    }
  }, [projects]);

  const handleSubmit = () => {
    addTask(formData);
    navigate(`/project/${formData.projectId}`);
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={formContainerStyle}>
      <h1 style={{ marginTop: 0, marginBottom: '2rem', color: 'var(--text-main)' }}>Add New Task</h1>
      <form onSubmit={handleSubmit} style={formStyle}>
        <div>
          <label style={labelStyle}>Task Title</label>
          <input 
            type="text" 
            value={formData.title}
            onChange={e => handleInputChange(setFormData, 'title', e.target.value)}
            placeholder="e.g. Design Homepage"
            style={inputStyle}
            required
          />
        </div>
        
        <div>
          <label style={labelStyle}>Description</label>
          <textarea 
            value={formData.description}
            onChange={e => handleInputChange(setFormData, 'description', e.target.value)}
            placeholder="Details about this task..."
            style={textareaStyle}
            required
          />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={labelStyle}>Select Project</label>
            <select 
              value={formData.projectId}
              onChange={e => handleInputChange(setFormData, 'projectId', e.target.value)}
              style={inputStyle}
              required
            >
              <option value="" disabled>Select a project</option>
              {projects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>Status</label>
            <select 
              value={formData.status}
              onChange={e => handleInputChange(setFormData, 'status', e.target.value)}
              style={inputStyle}
            >
              {TASK_STATUSES.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button type="submit" style={{ ...primaryButtonStyle, flex: 1 }}
            onMouseEnter={primaryButtonHover}
            onMouseLeave={primaryButtonLeave}
          >
            Create Task
          </button>
          <button type="button" onClick={() => navigate(-1)} style={secondaryButtonStyle}
            onMouseEnter={secondaryButtonHover}
            onMouseLeave={secondaryButtonLeave}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
