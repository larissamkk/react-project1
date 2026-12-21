import Hero from "../Components/Hero";
import About from "../Components/About";
import Contact from "../Components/Contact";
import Featured from "../Components/Featured";

function Home() {
  return (
    <>
      <Hero />
    <Featured/>
      <About />
      <Contact />
    </>
  );
}

export default Home;