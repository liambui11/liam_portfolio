import type { FC } from "react";
import Nav from "./components/Nav/Nav";
import Sidebar from "./components/Sidebar/Sidebar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";

const App: FC = () => {
  return (
    <>
      <Nav />
        <Sidebar />
      <main className="lg:ml-20">
        <Hero />
        
        <About />

        <Skills />

        <section
          id="projects"
          className="h-screen py-24 px-10 max-w-5xl mx-auto border-t border-gray-100 flex items-center justify-center"
        >
          <h2 className="font-serif text-4xl text-black">
            Projects Section (Coming Soon)
          </h2>
        </section>
        <section
          id="achievements"
          className="h-screen py-24 px-10 max-w-5xl mx-auto border-t border-gray-100 flex items-center justify-center"
        >
          <h2 className="font-serif text-4xl text-black">
            Achievements Section (Coming Soon)
          </h2>
        </section>
        <section
          id="contact"
          className="h-screen py-24 px-10 max-w-5xl mx-auto border-t border-gray-100 flex items-center justify-center"
        >
          <h2 className="font-serif text-4xl text-black">
            Contact Section (Coming Soon)
          </h2>
        </section>
      </main>
      <footer className="py-12 border-t border-gray-300 text-center text-gray-500 text-xs lg:ml-20">
        © {new Date().getFullYear()} Bui Kinh Luan. Built with React + GSAP.
      </footer>
    </>
  );
};

export default App;
