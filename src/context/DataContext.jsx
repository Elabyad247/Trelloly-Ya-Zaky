import { createContext, useContext, useState, useEffect } from 'react';
import { fetchProjects, fetchTasks } from '../services/api';
import { TASK_STATUSES } from '../utils/helpers';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedProjects = localStorage.getItem('projects');
        const savedTasks = localStorage.getItem('tasks');

        if (savedProjects && savedTasks) {
          setProjects(JSON.parse(savedProjects));
          setTasks(JSON.parse(savedTasks));
        } else {
          const [usersData, todosData] = await Promise.all([fetchProjects(), fetchTasks()]);
          
          const mappedProjects = usersData.map(user => ({
            id: user.id,
            title: user.name,
            description: user.company.catchPhrase,
          }));

          const mappedTasks = todosData.map(todo => ({
            id: todo.id,
            title: todo.title,
            status: todo.completed ? TASK_STATUSES[2] : TASK_STATUSES[0],
            projectId: todo.userId,
            description: 'No description available for API tasks.'
          }));

          setProjects(mappedProjects);
          setTasks(mappedTasks);
        }
      } catch (error) {
        console.error("Failed to load data", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    if (!loading && (projects.length > 0 || tasks.length > 0)) {
      localStorage.setItem('projects', JSON.stringify(projects));
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [projects, tasks, loading]);

  const addProject = (project) => {
    const newProject = { ...project, id: Date.now() };
    setProjects(prev => [newProject, ...prev]);
  };

  const addTask = (task) => {
    const newTask = { ...task, id: Date.now() };
    if (!newTask.status) newTask.status = TASK_STATUSES[0];
    setTasks(prev => [newTask, ...prev]);
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const moveTask = (taskId, newStatus) => {
    setTasks(prev => prev.map(t => 
      t.id === taskId ? { ...t, status: newStatus } : t
    ));
  };

  const getProjectTasks = (projectId) => {
    return tasks.filter(t => t.projectId == projectId);
  };

  return (
    <DataContext.Provider value={{
      projects,
      tasks,
      loading,
      addProject,
      addTask,
      deleteTask,
      moveTask,
      getProjectTasks
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
