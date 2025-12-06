import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from './pages/Dashboard';
import ProjectTasks from './pages/ProjectTasks';
import AddProject from './pages/AddProject';
import AddTask from './pages/AddTask';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="project/:id" element={<ProjectTasks />} />
          <Route path="add-project" element={<AddProject />} />
          <Route path="add-task" element={<AddTask />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
