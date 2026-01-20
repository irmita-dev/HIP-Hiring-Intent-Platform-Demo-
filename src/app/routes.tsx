import { Route, Routes } from "react-router-dom";
import { LandingPage } from "../ui/pages/LandingPage";
import { JobsListPage } from "../ui/pages/JobsListPage";
import { CreateJobPage } from "../ui/pages/CreateJobPage";
import { JobDetailPage } from "../ui/pages/JobDetailPage";
import { CandidateViewPage } from "../ui/pages/CandidateViewPage";
import { ResetDemoPage } from "../ui/pages/ResetDemoPage";
import { NotFoundPage } from "../ui/pages/NotFoundPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/jobs" element={<JobsListPage />} />
      <Route path="/jobs/new" element={<CreateJobPage />} />
      <Route path="/jobs/:jobId" element={<JobDetailPage />} />
      <Route path="/c/:jobId" element={<CandidateViewPage />} />
      <Route path="/reset" element={<ResetDemoPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}