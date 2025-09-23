
import './App.css';
import LoginPage from './components/login';
import CandidateSignUp from './components/candidate_signup';
import { Routes, Route } from 'react-router-dom';
import RecruiterSignUp from './components/recruiter_signup';
import HrDashboard from './components/hr_dashboard';

function App() {
  return (
    <div className="App">
       <Routes>
          <Route path='/' element={<LoginPage />} />
          <Route path='/candidate_sign' element={<CandidateSignUp />} />
          <Route path='/hr_signup' element={<RecruiterSignUp />} />
          <Route path='/hr_dashboard' element={<HrDashboard />} />
        </Routes>
    </div>
  );
}

export default App;
