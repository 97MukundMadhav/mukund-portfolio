import Navbar from "../components/navbar/Navbar";
import Hero from "../components/hero/Hero";
import AboutPreview from "../components/about/AboutPreview";
import skills from "../components/skills/skills";
import Experience from "../components/experience/Experience";
import Projects from "../components/projects/Projects";
import Contact from "../components/contact/Contact";
import Footer from "../components/footer/Footer";

function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#030712]">
      <Navbar />

      <Hero />

      <AboutPreview />

      <skills />

      <Experience />

      <Projects />

      <Contact />

      <Footer />
    </div>
  );
}

export default Home;