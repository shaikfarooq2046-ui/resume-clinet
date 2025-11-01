import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './container/Login';
import Registration from './container/Registration';
import Dashboard from './container/Dashboard';
import Cvcreate from './container/Cvcreate';
import CvEdit from './container/CvEdit';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Registration />} />
         <Route path="/dashboard" element={<Dashboard />} />
         <Route path="/cvcreate" element={<Cvcreate />} />
         <Route path="/cvedit/:cvId" element={<CvEdit />} />
      </Routes>
    </Router>
  );
}

export default App;
