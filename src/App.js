import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import EmployeeList from './pages/Employee/EmployeeList';
import EmployeeForm from './pages/Employee/EmployeeForm';
import EmployeeDetail from './pages/Employee/EmployeeDetail';
import SurveyOverview from './pages/Survey/SurveyOverview';
import SurveyList from './pages/Survey/SurveyList';
import SurveyForm from './pages/Survey/SurveyForm';
import SurveyAnalytics from './pages/Survey/SurveyAnalytics';
import EventOverview from './pages/Event/EventOverview';
import EventList from './pages/Event/EventList';
import EventForm from './pages/Event/EventForm';
import EventDetail from './pages/Event/EventDetail';
import JobList from './pages/Hiring/JobList';
import JobForm from './pages/Hiring/JobForm';
import CandidateList from './pages/Hiring/CandidateList';
import JobDetail from './pages/Hiring/JobDetail';
import JobStatusUpdate from './pages/Hiring/JobStatusUpdate';
import AttritionOverview from './pages/Attrition/AttritionOverview';
import AttritionAnalysis from './pages/Attrition/AttritionAnalysis';
import Profile from './pages/Profile/Profile';

function App() {
  // Authentication disabled - always show dashboard
  const isAuthenticated = true;

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Login and Register routes removed - authentication disabled */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="employees" element={<EmployeeList />} />
            <Route path="employees/create" element={<EmployeeForm />} />
            <Route path="employees/edit/:id" element={<EmployeeForm />} />
            <Route path="employees/:id" element={<EmployeeDetail />} />
            <Route path="survey/overview" element={<SurveyOverview />} />
            <Route path="surveys" element={<SurveyList />} />
            <Route path="surveys/create" element={<SurveyForm />} />
            <Route path="surveys/edit/:id" element={<SurveyForm />} />
            <Route path="surveys/analytics/:id" element={<SurveyAnalytics />} />
            <Route path="event/overview" element={<EventOverview />} />
            <Route path="events" element={<EventList />} />
            <Route path="events/create" element={<EventForm />} />
            <Route path="events/edit/:id" element={<EventForm />} />
            <Route path="events/:id" element={<EventDetail />} />
            <Route path="jobs" element={<JobList />} />
            <Route path="jobs/create" element={<JobForm />} />
            <Route path="jobs/edit/:id" element={<JobForm />} />
            <Route path="jobs/:id/candidates" element={<CandidateList />} />
            <Route path="jobs/:id/status" element={<JobStatusUpdate />} />
            <Route path="jobs/:id" element={<JobDetail />} />
            <Route path="attrition/overview" element={<AttritionOverview />} />
            <Route path="attrition/analysis" element={<AttritionAnalysis />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
