import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Loader from "./components/common/Loader";
import ScrollProgress from "./components/common/ScrollProgress";
import ScrollToTop from "./components/common/ScrollToTop";

import Cursor from "./components/cursor/Cursor";
import CursorTrail from "./components/cursor/CursorTrail";

import Spotlight from "./components/effects/Spotlight";
import Particles from "./components/effects/Particles";
import GridBackground from "./components/effects/GridBackground";
import MouseSpotlight from "./components/effects/MouseSpotlight";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import NotFound from "./pages/NotFound";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      {/* Global Effects */}
      <Spotlight />
      <GridBackground />
       <MouseSpotlight />
      <Particles />
      <Cursor />
      <CursorTrail />
      <ScrollProgress />
      <ScrollToTop />

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;