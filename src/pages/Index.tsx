import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import WhoFits from "@/components/WhoFits";
import Directions from "@/components/Directions";
import Projects from "@/components/Projects";
import Team from "@/components/Team";
import Partners from "@/components/Partners";
import Participants from "@/components/Participants";
import News from "@/components/News";
import Contacts from "@/components/Contacts";
import PartnerLogos from "@/components/PartnerLogos";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Navbar />
      <main>
        {/* 1. Hero */}
        <Hero />
        {/* 2. Stats — Цифры, которые говорят */}
        <Stats />
        {/* 3. О фонде */}
        <About />
        {/* 4. Кому подойдёт фонд */}
        <WhoFits />
        {/* 5. Направления фонда */}
        <Directions />
        {/* 6. Проекты фонда */}
        <Projects />
        {/* 7. Наша команда */}
        <Team />
        {/* 8. Создавайте перемены (Partners CTA) */}
        <Partners />
        {/* 9. Подать проект */}
        <Participants />
        {/* 10. Новости */}
        <News />
        {/* Контакты */}
        <Contacts />
        {/* Логотипы партнёров */}
        <PartnerLogos />
      </main>
      <Footer />
    </>
  );
};

export default Index;
