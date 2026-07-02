import { Routes, Route } from "react-router-dom";
import HRMSIntegration from "../pages/HRMSIntegration";

import Session from "../pages/Session";
import EmployeeUpload from "../pages/EmployeeUpload";

import DataRefresh from "../pages/DataRefresh";
import SalaryPromotion from "../pages/SalaryPromotion";
import Notifications from "../pages/Notifications";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../components/ProtectedRoute";

import Roles from "../pages/Roles";

import PipelineMonitor from "../pages/PipelineMonitor";
import ModelTraining from "../pages/ModelTraining";
import AttritionPredictionEngine from "../pages/AttritionPredictionEngine";


import RiskScore from "../pages/RiskScore";
import ImportLogs from "../pages/ImportLogs";

import XGBoost from "../pages/XGBoost";

import DataCleaning from "../pages/DataCleaning";

import MissingValues from "../pages/MissingValues";

import DataNormalization from "../pages/DataNormalization";

import ExecutiveDashboard from "../pages/ExecutiveDashboard";
import RiskVisualization from "../pages/RiskVisualization";

import AttritionTrends from "../pages/AttritionTrends";
import HeatmapDashboard from "../pages/HeatmapDashboard";
import RetentionRecommendation from "../pages/RetentionRecommendation";
import ModelComparison from "../pages/ModelComparison";

import FeatureEngineering from "../pages/FeatureEngineering";
import LogisticRegression from "../pages/LogisticRegression";
import RandomForest from "../pages/RandomForest";

import OutlierDetection from "../pages/OutlierDetection";

function AppRoutes() {
  return (
    <Routes>

      {/* Login */}
      <Route path="/" element={<Login />} />
      

      <Route
  element={
    <ProtectedRoute>
      <DashboardLayout />
    </ProtectedRoute>
  }
>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/roles" element={<Roles />} />
  <Route path="/sessions" element={<Session />} />
</Route>

<Route
  path="/employee-upload"
  element={<EmployeeUpload />}
/>


<Route
  path="/hrms"
  element={<HRMSIntegration />}
/>

<Route
  path="/model-training"
  element={<ModelTraining />}
/>
<Route
    path="/retention-recommendation"
    element={<RetentionRecommendation />}
/>

<Route
    path="/salary-promotion"
    element={<SalaryPromotion />}
/>


<Route
  path="/model-comparison"
  element={<ModelComparison />}
/>

<Route
  path="/attrition-engine"
  element={<AttritionPredictionEngine />}
/>

<Route
  path="/risk-score"
  element={<RiskScore />}
/>

<Route
  path="/notifications"
  element={<Notifications />}
/>

<Route
    path="/risk-visualization"
    element={<RiskVisualization />}
/>

<Route
  path="/heatmap-dashboard"
  element={<HeatmapDashboard />}
/>

<Route
  path="/attrition-trends"
  element={<AttritionTrends />}
/>

<Route
    path="/executive-dashboard"
    element={<ExecutiveDashboard />}
/>

<Route
  path="/logistic-regression"
  element={<LogisticRegression />}
/>



<Route
  path="/data-cleaning"
  element={<DataCleaning />}
/>

<Route
  path="/outlier-detection"
  element={<OutlierDetection />}
/>


<Route
  path="/pipeline-monitor"
  element={<PipelineMonitor />}
/>

<Route
  path="/random-forest"
  element={<RandomForest />}
/>
<Route
  path="/xgboost"
  element={<XGBoost />}
/>


<Route
  path="/data-normalization"
  element={<DataNormalization />}
/>

<Route
  path="/feature-engineering"
  element={<FeatureEngineering />}
/>

<Route
  path="/missing-values"
  element={<MissingValues />}
/>

<Route
  path="/import-logs"
  element={<ImportLogs />}
/>

<Route
  path="/data-refresh"
  element={<DataRefresh />}
/>


    <Route path="/roles" element={<Roles />} />

      {/* Dashboard */}
      <Route element={<DashboardLayout />}>
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
      </Route>

    </Routes>
  );
}

export default AppRoutes;