import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import LandlordDashboard from './pages/landlord/Dashboard';
import Properties from './pages/landlord/Properties';
import Tenants from './pages/landlord/Tenants';
import Financials from './pages/landlord/Financials';
import Inquiries from './pages/landlord/Inquiries';
import TenantDashboard from './pages/tenant/Dashboard';
import HomeProperties from './pages/tenant/HomeProperties';
import Payments from './pages/tenant/Payments';
import MyInquiries from './pages/tenant/MyInquiries';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes placeholder */}
        <Route path="/landlord" element={<Layout role="landlord" />}>
          <Route path="dashboard" element={<LandlordDashboard />} />
          <Route path="properties" element={<Properties />} />
          <Route path="tenants" element={<Tenants />} />
          <Route path="financials" element={<Financials />} />
          <Route path="inquiries" element={<Inquiries />} />
        </Route>

        <Route path="/tenant" element={<Layout role="tenant" />}>
          <Route path="dashboard" element={<TenantDashboard />} />
          <Route path="browse" element={<HomeProperties />} />
          <Route path="payments" element={<Payments />} />
          <Route path="inquiries" element={<MyInquiries />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
