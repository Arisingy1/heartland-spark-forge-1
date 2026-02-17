import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="about" className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-warm to-transparent opacity-50" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        {/* Section header - full width, dramatic */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16 md:mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 max-w-[60px] bg-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-[0.2em]">О фонде</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl lg:text-7xl font-bold text-foreground leading-tight max-w-4xl">
            Мы верим, что каждый может стать частью
            <span className="text-primary"> перемен</span>
          </h2>
        </motion.div>

        {/* Three column text blocks */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {[
            { title: "Кто мы", text: "Команда людей, объединённых верой в то, что каждый может стать частью позитивных перемен. Фонд Созидания — платформа для тех, кто готов действовать." },
            { title: "Почему созданы", text: "Мы увидели разрыв между идеями и их реализацией. Талантливые люди нуждаются не только в деньгах, но и в инфраструктуре и системной поддержке." },
            { title: "Наше видение", text: "Мир, в котором социальное воздействие — не побочный эффект, а осознанная цель каждого проекта и каждого партнёрства." },
          ].map((block, i) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
              className="relative"
            >
              <div className="absolute top-0 left-0 w-12 h-1 bg-gradient-accent rounded-full" />
              <h3 className="font-display text-xl font-bold text-foreground mt-6 mb-3">{block.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{block.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
