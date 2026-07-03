import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login";

import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../components/ProtectedRoute";

import Dashboard from "../pages/Dashboard";
import Roles from "../pages/Roles";
import Session from "../pages/Session";
import SecurityDashboard from "../pages/SecurityDashboard";

import EmployeeUpload from "../pages/EmployeeUpload";
import HRMSIntegration from "../pages/HRMSIntegration";
import DataRefresh from "../pages/DataRefresh";
import ImportLogs from "../pages/ImportLogs";

import DataCleaning from "../pages/DataCleaning";
import MissingValues from "../pages/MissingValues";
import DataNormalization from "../pages/DataNormalization";
import FeatureEngineering from "../pages/FeatureEngineering";
import OutlierDetection from "../pages/OutlierDetection";
import PipelineMonitor from "../pages/PipelineMonitor";

import ModelTraining from "../pages/ModelTraining";
import LogisticRegression from "../pages/LogisticRegression";
import RandomForest from "../pages/RandomForest";
import XGBoost from "../pages/XGBoost";
import ModelComparison from "../pages/ModelComparison";

import AttritionPredictionEngine from "../pages/AttritionPredictionEngine";
import RiskScore from "../pages/RiskScore";

import ExecutiveDashboard from "../pages/ExecutiveDashboard";
import RiskVisualization from "../pages/RiskVisualization";
import AttritionTrends from "../pages/AttritionTrends";
import HeatmapDashboard from "../pages/HeatmapDashboard";

import RetentionRecommendation from "../pages/RetentionRecommendation";
import SalaryPromotion from "../pages/SalaryPromotion";

import Reports from "../pages/Reports";
import Notifications from "../pages/Notifications";

function AppRoutes() {
  return (
    <Routes>

      <Route path="/" element={<Login />} />

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/roles"
          element={
            <ProtectedRoute allowedRoles={[1]}>
              <Roles />
            </ProtectedRoute>
          }
        />

        <Route
          path="/sessions"
          element={
            <ProtectedRoute allowedRoles={[1]}>
              <Session />
            </ProtectedRoute>
          }
        />

        <Route
          path="/security"
          element={
            <ProtectedRoute allowedRoles={[1]}>
              <SecurityDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/employee-upload"
          element={
            <ProtectedRoute allowedRoles={[1,2]}>
              <EmployeeUpload />
            </ProtectedRoute>
          }
        />

        <Route
          path="/hrms"
          element={
            <ProtectedRoute allowedRoles={[1,2]}>
              <HRMSIntegration />
            </ProtectedRoute>
          }
        />

        <Route
          path="/data-refresh"
          element={
            <ProtectedRoute allowedRoles={[1,2]}>
              <DataRefresh />
            </ProtectedRoute>
          }
        />

        <Route
          path="/import-logs"
          element={
            <ProtectedRoute allowedRoles={[1,2]}>
              <ImportLogs />
            </ProtectedRoute>
          }
        />


                {/* Data Processing */}

        <Route
          path="/data-cleaning"
          element={
            <ProtectedRoute allowedRoles={[1,2]}>
              <DataCleaning />
            </ProtectedRoute>
          }
        />

        <Route
          path="/missing-values"
          element={
            <ProtectedRoute allowedRoles={[1,2]}>
              <MissingValues />
            </ProtectedRoute>
          }
        />

        <Route
          path="/data-normalization"
          element={
            <ProtectedRoute allowedRoles={[1,2]}>
              <DataNormalization />
            </ProtectedRoute>
          }
        />

        <Route
          path="/feature-engineering"
          element={
            <ProtectedRoute allowedRoles={[1,2]}>
              <FeatureEngineering />
            </ProtectedRoute>
          }
        />

        <Route
          path="/outlier-detection"
          element={
            <ProtectedRoute allowedRoles={[1,2]}>
              <OutlierDetection />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pipeline-monitor"
          element={
            <ProtectedRoute allowedRoles={[1,2]}>
              <PipelineMonitor />
            </ProtectedRoute>
          }
        />

        {/* Machine Learning */}

        <Route
          path="/model-training"
          element={
            <ProtectedRoute allowedRoles={[1,2,3]}>
              <ModelTraining />
            </ProtectedRoute>
          }
        />

        <Route
          path="/logistic-regression"
          element={
            <ProtectedRoute allowedRoles={[1,2,3]}>
              <LogisticRegression />
            </ProtectedRoute>
          }
        />

        <Route
          path="/random-forest"
          element={
            <ProtectedRoute allowedRoles={[1,2,3]}>
              <RandomForest />
            </ProtectedRoute>
          }
        />

        <Route
          path="/xgboost"
          element={
            <ProtectedRoute allowedRoles={[1,2,3]}>
              <XGBoost />
            </ProtectedRoute>
          }
        />

        <Route
          path="/model-comparison"
          element={
            <ProtectedRoute allowedRoles={[1,2,3]}>
              <ModelComparison />
            </ProtectedRoute>
          }
        />

                {/* Prediction */}

        <Route
          path="/attrition-engine"
          element={
            <ProtectedRoute allowedRoles={[1,2,3]}>
              <AttritionPredictionEngine />
            </ProtectedRoute>
          }
        />

        <Route
          path="/risk-score"
          element={
            <ProtectedRoute allowedRoles={[1,2,3]}>
              <RiskScore />
            </ProtectedRoute>
          }
        />

        {/* Dashboards */}

        <Route
          path="/executive-dashboard"
          element={
            <ProtectedRoute allowedRoles={[1,2,4]}>
              <ExecutiveDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/risk-visualization"
          element={
            <ProtectedRoute allowedRoles={[1,2,3,5]}>
              <RiskVisualization />
            </ProtectedRoute>
          }
        />

        <Route
          path="/attrition-trends"
          element={
            <ProtectedRoute allowedRoles={[1,2,3,5]}>
              <AttritionTrends />
            </ProtectedRoute>
          }
        />

        <Route
          path="/heatmap-dashboard"
          element={
            <ProtectedRoute allowedRoles={[1,2,3,5]}>
              <HeatmapDashboard />
            </ProtectedRoute>
          }
        />

        {/* Recommendations */}

        <Route
          path="/retention-recommendation"
          element={
            <ProtectedRoute allowedRoles={[1,2,4]}>
              <RetentionRecommendation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/salary-promotion"
          element={
            <ProtectedRoute allowedRoles={[1,2]}>
              <SalaryPromotion />
            </ProtectedRoute>
          }
        />

        {/* Reports */}

        <Route
          path="/reports"
          element={
            <ProtectedRoute allowedRoles={[1,2,3,5]}>
              <Reports />
            </ProtectedRoute>
          }
        />

        {/* Notifications */}

        <Route
          path="/notifications"
          element={
            <ProtectedRoute allowedRoles={[1,2,3,4,5]}>
              <Notifications />
            </ProtectedRoute>
          }
        />

              </Route>

    </Routes>
  );
}

export default AppRoutes;