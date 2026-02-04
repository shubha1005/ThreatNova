import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AnalyzePage from "./pages/AnalyzePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/analyze/:pcapId" element={<AnalyzePage />} />
    </Routes>
  );
}
