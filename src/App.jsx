import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LandingPage from './pages/LandingPage';
import PricingPage from './pages/PricingPage';
import MESPro from './pages/MESProPage';
import ARCProPage from './pages/ARCProPage';
import ContactPage from './pages/ContactPage';
import ARCSystemsHome from './pages/ARCSystemsHome';
import FeaturePage from './pages/FeaturePage';
import PlanningPage from './pages/PlanningPage';
import SalesManagementPage from './pages/features/SalesManagementPage';
import BudgetingPage from './pages/features/BudgetingPage';
import ProgressTrackingPage from './pages/features/ProgressTrackingPage';
import MaterialManagementPage from './pages/features/MaterialManagementPage';
import DesignManagementPage from './pages/features/DesignManagementPage';
import QualityManagementPage from './pages/features/QualityManagementPage';
import ProcurementManagementPage from './pages/features/ProcurementManagementPage';
import ProductionManagementPage from './pages/features/ProductionManagementPage';
import LabourManagementPage from './pages/features/LabourManagementPage';
import SubconManagementPage from './pages/features/SubconManagementPage';
import AssetEquipmentPage from './pages/features/AssetEquipmentPage';
import ProjectPLPage from './pages/features/ProjectPLPage';
import VendorBillingPage from './pages/features/VendorBillingPage';
import ClientInvoicingPage from './pages/features/ClientInvoicingPage';
import ReportsAnalyticsPage from './pages/features/ReportsAnalyticsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/products/mes-pro" element={<MESPro />} />
        <Route path="/products/arc-pro" element={<ARCProPage />} />
        <Route path="/products/planning" element={<PlanningPage />} />
        <Route path="/planning" element={<PlanningPage />} />
        <Route path="/features/planning" element={<PlanningPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/arc-systems" element={<ARCSystemsHome />} />
        <Route path="/features/sales-management" element={<SalesManagementPage />} />
        <Route path="/features/budgeting" element={<BudgetingPage />} />
        <Route path="/features/progress-tracking" element={<ProgressTrackingPage />} />
        <Route path="/features/material-management" element={<MaterialManagementPage />} />
        <Route path="/features/design-management" element={<DesignManagementPage />} />
        <Route path="/features/quality-management" element={<QualityManagementPage />} />
        <Route path="/features/procurement-management" element={<ProcurementManagementPage />} />
        <Route path="/features/production-management" element={<ProductionManagementPage />} />
        <Route path="/features/labour-management" element={<LabourManagementPage />} />
        <Route path="/features/subcon-management" element={<SubconManagementPage />} />
        <Route path="/features/asset-equipment" element={<AssetEquipmentPage />} />
        <Route path="/features/project-pl" element={<ProjectPLPage />} />
        <Route path="/features/vendor-billing" element={<VendorBillingPage />} />
        <Route path="/features/client-invoicing" element={<ClientInvoicingPage />} />
        <Route path="/features/reports-analytics" element={<ReportsAnalyticsPage />} />
        <Route path="/features/:slug" element={<FeaturePage />} />
        <Route path="/solutions/:slug" element={<FeaturePage />} />
        <Route path="/resources/:slug" element={<FeaturePage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
