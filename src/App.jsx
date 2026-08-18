import Header from "./views/Header/Header.jsx";
import Hero from "./views/Hero/Hero.jsx";
import About from "./views/About/About.jsx";
import Skills from "./views/Skills/Skills.jsx";
import Projects from "./views/Projects/Projects.jsx";
import Contact from "./views/Contact/Contact.jsx";
import Footer from "./views/Footer/Footer.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
