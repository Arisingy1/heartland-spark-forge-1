import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Directions from "@/components/Directions";
import Projects from "@/components/Projects";
import Partners from "@/components/Partners";
import Participants from "@/components/Participants";
import News from "@/components/News";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <Directions />
        <Projects />
        <Partners />
        <Participants />
        <News />
        <Contacts />
      </main>
      <Footer />
    </>
  );
};

export default Index;
