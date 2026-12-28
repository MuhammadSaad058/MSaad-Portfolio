import { Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import Layout from "./components/Layout";
import RouteEffects from "./components/RouteEffects";
import Index from "./pages/Index";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";

/** Wrapped in BrowserRouter by main.tsx and in StaticRouter by entry-server.tsx. */
const App = () => (
  <LanguageProvider>
    <RouteEffects />
    <Layout>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  </LanguageProvider>
);

export default App;
