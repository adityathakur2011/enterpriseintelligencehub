import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import PageMeta from "./components/common/PageMeta";
import MainLayout from "./layouts/MainLayout";
import EngineerEIPage from "./pages/EngineerEIPage";
import HomePage from "./pages/HomePage";
import InsightsPage from "./pages/InsightsPage";
import NotFoundPage from "./pages/NotFoundPage";
import PeopleTransformationPage from "./pages/PeopleTransformationPage";
import ScienceBehindEIPage from "./pages/ScienceBehindEIPage";
import StartConversationPage from "./pages/StartConversationPage";
import StructuredContextEngineeringPage from "./pages/StructuredContextEngineeringPage";
import UnderstandEIPage from "./pages/UnderstandEIPage";
import VideoDetailPage from "./pages/VideoDetailPage";
import VideoLibraryPage from "./pages/VideoLibraryPage";

function ScrollToTop() {
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
  }, [location.pathname, location.search, location.hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageMeta />
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="understand-ei" element={<UnderstandEIPage />} />
          <Route path="science-behind-ei" element={<ScienceBehindEIPage />} />
          <Route path="engineer-ei" element={<EngineerEIPage />} />
          <Route path="structured-context-engineering" element={<StructuredContextEngineeringPage />} />
          <Route path="people-transformation" element={<PeopleTransformationPage />} />
          <Route path="insights" element={<InsightsPage />} />
          <Route path="insights/videos" element={<VideoLibraryPage />} />
          <Route path="insights/videos/watch" element={<VideoDetailPage />} />
          <Route path="start-a-conversation" element={<StartConversationPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
