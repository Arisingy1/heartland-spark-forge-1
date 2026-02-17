import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import presidentPhoto from "@/assets/team-president.png";
import boardPhoto from "@/assets/team-soviet.png";

// NOTE: Add more team member photos to src/assets/
const teamMembers = [
  {
    name: "Анастасия Митькина",
    role: "Президент фонда",
    desc: "Основатель и идейный вдохновитель. Направляет стратегию и развитие фонда, объединяя лучших экспертов.",
    photo: presidentPhoto,
    category: "president",
  },
  {
    name: "Член совета директоров",
    role: "Совет директоров",
    desc: "Эксперт в области социальных проектов и стратегического развития.",
    photo: boardPhoto,
    category: "board",
  },
];

const Team = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % teamMembers.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
  };

  return (
    <section id="team" className="py-20 md:py-28 bg-warm relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,hsl(var(--gold)/0.06),transparent_50%)]" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12 md:mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px flex-1 max-w-[60px] bg-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-[0.2em]">Команда</span>
            <div className="h-px flex-1 max-w-[60px] bg-primary" />
          </div>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-foreground">
            Наша команда
          </h2>
        </motion.div>

        {/* Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Navigation arrows */}
            {teamMembers.length > 1 && (
              <>
                <button
                  onClick={prev}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-card border border-border shadow-card flex items-center justify-center hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                  aria-label="Предыдущий"
                >
                  <ChevronLeft className="text-foreground" size={20} />
                </button>
                <button
                  onClick={next}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-card border border-border shadow-card flex items-center justify-center hover:bg-primary/10 hover:border-primary/30 transition-all duration-300"
                  aria-label="Следующий"
                >
                  <ChevronRight className="text-foreground" size={20} />
                </button>
              </>
            )}

            {/* Card */}
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-card rounded-3xl shadow-card border border-border/50 overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-0">
                {/* Photo with gradient background */}
                <div className="relative aspect-[3/4] md:aspect-auto min-h-[400px] overflow-hidden">
                  {/* Gradient background behind photo */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-gold/30" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_80%,hsl(var(--primary)/0.15),transparent_60%)]" />
                  <img
                    src={teamMembers[currentIndex].photo}
                    alt={teamMembers[currentIndex].name}
                    className="relative z-10 w-full h-full object-cover object-top"
                  />
                  {/* Fallback initials */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-6xl font-bold text-primary/20">
                      {teamMembers[currentIndex].name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.15em] mb-3 bg-primary/10 rounded-full px-3 py-1 self-start">
                    {teamMembers[currentIndex].category === "president" ? "Президент фонда" : "Совет директоров"}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                    {teamMembers[currentIndex].name}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-1">{teamMembers[currentIndex].role}</p>
                  <p className="text-muted-foreground leading-relaxed mt-4">{teamMembers[currentIndex].desc}</p>
                </div>
              </div>
            </motion.div>

            {/* Dots */}
            {teamMembers.length > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {teamMembers.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      i === currentIndex ? "bg-primary w-8" : "bg-border hover:bg-primary/30"
                    }`}
                    aria-label={`Слайд ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
