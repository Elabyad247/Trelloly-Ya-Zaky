import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { primaryButtonStyle, primaryButtonHover, primaryButtonLeave, secondaryButtonStyle, secondaryButtonHover, secondaryButtonLeave } from '../utils/styles';
import { formContainerStyle, formStyle, labelStyle, inputStyle, textareaStyle } from '../utils/formStyles';
import { handleInputChange } from '../utils/helpers';

export default function AddProject() {
  const navigate = useNavigate();
  const { addProject } = useData();
  const [formData, setFormData] = useState({ title: '', description: '' });

  const handleSubmit = () => {
    addProject(formData);
    navigate('/');
  };

  return (
    <div style={formContainerStyle}>
      <h1 style={{ marginTop: 0, marginBottom: '2rem', color: 'var(--text-main)' }}>Add New Project</h1>
      <form onSubmit={handleSubmit} style={formStyle}>
        <div>
          <label style={labelStyle}>Project Title</label>
          <input 
            type="text" 
            value={formData.title}
            onChange={e => handleInputChange(setFormData, 'title', e.target.value)}
            placeholder="e.g. Website Redesign"
            style={inputStyle}
            required
          />
        </div>
        
        <div>
          <label style={labelStyle}>Description</label>
          <textarea 
            value={formData.description}
            onChange={e => handleInputChange(setFormData, 'description', e.target.value)}
            placeholder="Short description of the project..."
            style={textareaStyle}
            required
          />
        </div>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button type="submit" style={{ ...primaryButtonStyle, flex: 1 }}
            onMouseEnter={primaryButtonHover}
            onMouseLeave={primaryButtonLeave}
          >
            Create Project
          </button>
          <button type="button" onClick={() => navigate('/')} style={secondaryButtonStyle}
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
