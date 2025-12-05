import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from "react-router-dom";
import Login from "./login/login";
import Home from "./Dashboard/Home";
import Layout from "./Dashboard/Layout";
import TableList from "./Table";
import Register from "./login/Register";
import ForgotPassword from "./login/ForgotPassword";
import OtpPage from "./login/Otppage";
import Billing from "./billing";
import Employees from "./Employees";
import PurchasePage from "./purchase/PurchasePage";
import VendorPage from "./purchase/VendorPage";
import WorkPage from "./Dashboard/WorkPage";
import { MenuPage} from "./Pages/MenuPage";

// Lightweight placeholder pages so sidebar links always resolve to a page
//const MenuPage = () => <div className="p-6"></div>;
const InventoryPage = () => <div className="p-6">Inventory page (placeholder)</div>;
// (real `PurchasePage` and `VendorPage` are imported above)
const ExpensePage = () => <div className="p-6">Expense page (placeholder)</div>;
const CustomerPage = () => <div className="p-6">Customer page (placeholder)</div>;
const ReportsPage = () => <div className="p-6">Reports page (placeholder)</div>;
const AdvancedOptionsPage = () => <div className="p-6">Advanced Options (placeholder)</div>;
const SettingsPage = () => <div className="p-6">Settings (placeholder)</div>;
const TableDetailPage = () => {
  const params = useParams();
  return <div className="p-6">Table detail: {params.id}</div>;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot" element={<ForgotPassword />} />
        <Route path="/otppage" element={<OtpPage />} />
        <Route path="/home" element={<Layout><Home /></Layout>} />
        <Route path="/menu" element={<Layout><MenuPage /></Layout>} />
        <Route path="/inventory" element={<Layout><InventoryPage /></Layout>} />
        <Route path="/purchase" element={<Layout><PurchasePage /></Layout>} />
        <Route path="/purchase/vendors" element={<Layout><VendorPage /></Layout>} />
        <Route path="/purchase/vendor" element={<Layout><VendorPage /></Layout>} />
        <Route path="/work" element={<Layout><WorkPage /></Layout>} />
        <Route path="/billing" element={<Layout><Billing /></Layout>} />
        <Route path="/expense" element={<Layout><ExpensePage /></Layout>} />
        <Route path="/customer" element={<Layout><CustomerPage /></Layout>} />
        <Route path="/employees" element={<Layout><Employees /></Layout>} />
        <Route path="/reports" element={<Layout><ReportsPage /></Layout>} />
        <Route path="/advanced-options" element={<Layout><AdvancedOptionsPage /></Layout>} />
        <Route path="/settings" element={<Layout><SettingsPage /></Layout>} />
        <Route path="/table" element={<TableList />} />
        <Route path="/table/:id" element={<Layout><TableDetailPage /></Layout>} />

        {/* Optional: redirect unknown paths to login */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
