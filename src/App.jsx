import "./App.css";

import useNavContext from "./Context/NavContext";

import NotFoundPage from "./Pages/NotFoundPage";
import QualityControlPage from "./Pages/QualityControlPage";
import PlannerPage from "./Pages/PlannerPage";
import AdminPage from "./Pages/AdminPage";
import HomePage from "./Pages/HomePage";
import TechnicianPage from "./Pages/TechnicianPage";
import { useEffect } from "react";
import TabHolder from "./Pages/Tabholder";
import PlannerWOPage from "./Pages/PlannerWOPage";

export default function App() {
  const { state, parseURL } = useNavContext();

  useEffect(() => {
    parseURL(window.location);
  }, []);

  function makeCurrentPage() {
    switch (state.path?.toLowerCase()) {
      case "/":
        return <HomePage />;
      case "admin":
        return <AdminPage />;
      case "planner":
        return <PlannerPage />;
      case "plannerWO":
        return <PlannerWOPage />;
      case "qc":
        return <QualityControlPage />;
      case "tech":
        return <TechnicianPage />;
      default:
        return <NotFoundPage />;
    }
  }

  return <TabHolder>{makeCurrentPage()}</TabHolder>;
}
