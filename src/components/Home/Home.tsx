import { FC } from "react";
import Hero from "../Hero/Hero";
import About from "../About/About";
import Skills from "../Skills/Skills";
import Projects from "../Projects/Projects";

const Home: FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      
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
    </>
  );
};

export default Home;
