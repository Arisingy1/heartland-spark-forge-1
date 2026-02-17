import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sprout, Palette, Handshake, Globe } from "lucide-react";

const directions = [
  {
    icon: Sprout,
    title: "Социальные инициативы",
    desc: "Реабилитационные программы, инклюзивные проекты и программы социальной адаптации для устойчивого развития сообществ.",
    accent: "bg-primary",
    accentText: "text-primary",
  },
  {
    icon: Palette,
    title: "Культурные и образовательные проекты",
    desc: "Поддержка культурных и художественных проектов, образовательных программ и проектов развития компетенций будущего.",
    accent: "bg-secondary",
    accentText: "text-secondary",
  },
  {
    icon: Handshake,
    title: "Бизнес и предпринимательство",
    desc: "Интеграция бизнеса и социального воздействия, акселерация проектов на стыке предпринимательства и общественной пользы.",
    accent: "bg-coral",
    accentText: "text-coral",
  },
  {
    icon: Globe,
    title: "Междисциплинарные и международные проекты",
    desc: "Межрегиональные и международные инициативы, расширяющие горизонты сотрудничества и объединяющие разные сферы.",
    accent: "bg-gold",
    accentText: "text-gold",
  },
];

const Directions = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="directions" className="py-20 md:py-28 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,hsl(var(--primary)/0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,hsl(var(--secondary)/0.05),transparent_50%)]" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-5 py-2 mb-6">
            <span className="text-sm font-semibold text-secondary">Что мы поддерживаем</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-5">
            Направления фонда
          </h2>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {directions.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -6 }}
              className="group relative bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 border border-border/50"
            >
              {/* Top accent bar */}
              <div className={`h-1.5 ${d.accent}`} />
              
              <div className="p-6 md:p-7">
                <div className={`w-14 h-14 rounded-2xl ${d.accent}/10 flex items-center justify-center mb-5`}>
                  <d.icon className={d.accentText} size={26} />
                </div>

                <h3 className="font-display text-lg md:text-xl font-bold text-foreground mb-3">
                  {d.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{d.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Caption */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="text-center text-muted-foreground text-base md:text-lg mt-10 md:mt-14 max-w-2xl mx-auto italic"
        >
          Мы поддерживаем проекты на стыке смысла, пользы и устойчивости
        </motion.p>
      </div>
    </section>
  );
};

export default Directions;
