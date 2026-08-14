import { BrowserRouter, Routes, Route } from "react-router-dom";

import LeaveDashboard from "./pages/LeaveDashboard";
import LeaveSettings from "./pages/LeaveSettings";
import LeaveRecall from "./pages/LeaveRecall";
import LeaveHistory from "./pages/LeaveHistory";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LeaveDashboard />} />
        <Route path="/settings" element={<LeaveSettings />} />
        <Route path="/recall" element={<LeaveRecall />} />
        <Route path="/history" element={<LeaveHistory />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;