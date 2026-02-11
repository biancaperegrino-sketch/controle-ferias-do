
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import EmployeesPage from './pages/Employees';
import { NewEmployeePage, NewVacationPage } from './pages/Forms';
import AnalyticsPage from './pages/Analytics';
import HolidaysPage from './pages/Holidays';
import SettingsPage from './pages/Settings';
import SummaryPage from './pages/Summary';
import LoginPage from './pages/Login';
import VacationsPage from './pages/Vacations';

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Dashboard />} />
        <Route path="/employees" element={<EmployeesPage />} />
        <Route path="/employees/new" element={<NewEmployeePage />} />
        <Route path="/vacations" element={<VacationsPage />} />
        <Route path="/vacations/new" element={<NewVacationPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/holidays" element={<HolidaysPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/summary" element={<SummaryPage />} />
      </Routes>
    </Router>
  );
};

export default App;
