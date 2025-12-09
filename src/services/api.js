const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const fetchProjects = async () => {
  const response = await fetch(`${BASE_URL}/users`);
  if (!response.ok) throw new Error('Failed to fetch projects');
  return response.json();
};

export const fetchTasks = async () => {
  const response = await fetch(`${BASE_URL}/todos`);
  if (!response.ok) throw new Error('Failed to fetch tasks');
  return response.json();
};
