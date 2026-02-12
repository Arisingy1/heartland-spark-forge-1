import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Palette, Sprout, Handshake, Globe, PartyPopper, BookOpen, ChevronRight } from "lucide-react";

const directions = [
  {
    icon: Palette,
    title: "Культура и искусство",
    desc: "Поддержка культурных и художественных проектов: выставки, арт-резиденции, публичные инсталляции.",
    formats: "Выставки, фестивали, арт-резиденции",
    audience: "Художники, кураторы, культурные организации",
    accent: "bg-primary",
  },
  {
    icon: Sprout,
    title: "Социальные инициативы",
    desc: "Реабилитационные программы, инклюзивные проекты и программы социальной адаптации.",
    formats: "Программы, мастерские, терапевтические сессии",
    audience: "НКО, социальные предприниматели, волонтёры",
    accent: "bg-secondary",
  },
  {
    icon: Handshake,
    title: "Бизнес и импакт",
    desc: "Интеграция бизнеса и социального воздействия для устойчивого развития сообществ.",
    formats: "Акселераторы, менторские программы, хакатоны",
    audience: "Предприниматели, корпорации, стартапы",
    accent: "bg-coral",
  },
  {
    icon: Globe,
    title: "Международные проекты",
    desc: "Межрегиональные и международные инициативы, расширяющие горизонты сотрудничества.",
    formats: "Обмены, конференции, совместные проекты",
    audience: "Международные фонды и организации",
    accent: "bg-gold",
  },
  {
    icon: PartyPopper,
    title: "Фестивали и события",
    desc: "Организация фестивалей, событий и образовательных форматов для широкой аудитории.",
    formats: "Фестивали, форумы, public talks",
    audience: "Широкая аудитория, СМИ, сообщества",
    accent: "bg-teal",
  },
  {
    icon: BookOpen,
    title: "Образование",
    desc: "Образовательные проекты, развивающие навыки и компетенции будущего.",
    formats: "Курсы, лекции, воркшопы, стипендии",
    audience: "Студенты, педагоги, исследователи",
    accent: "bg-primary",
  },
];

const Directions = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="directions" className="py-28 bg-warm relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,hsl(var(--primary)/0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,hsl(var(--secondary)/0.05),transparent_50%)]" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-5 py-2 mb-6">
            <span className="text-sm font-semibold text-secondary">6 направлений</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-5">
            Направления деятельности
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Мы работаем в сферах, где культура, бизнес и общество пересекаются.
          </p>
        </motion.div>

        {/* Bento-style grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {directions.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              whileHover={{ y: -6 }}
              onClick={() => setExpanded(expanded === i ? null : i)}
              className="group relative bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 cursor-pointer border border-border/50"
            >
              {/* Top accent bar */}
              <div className={`h-1.5 ${d.accent}`} />
              
              <div className="p-7">
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-14 h-14 rounded-2xl ${d.accent}/10 flex items-center justify-center`}>
                    <d.icon className={`${d.accent === "bg-primary" ? "text-primary" : d.accent === "bg-secondary" ? "text-secondary" : d.accent === "bg-coral" ? "text-coral" : d.accent === "bg-gold" ? "text-gold" : "text-teal"}`} size={26} />
                  </div>
                  <motion.div
                    animate={{ rotate: expanded === i ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronRight className="text-muted-foreground" size={20} />
                  </motion.div>
                </div>

                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  {d.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{d.desc}</p>

                {/* Expandable details */}
                <motion.div
                  initial={false}
                  animate={{ height: expanded === i ? "auto" : 0, opacity: expanded === i ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-5 mt-5 border-t border-border space-y-3">
                    <div className="flex items-start gap-2">
                      <span className="text-xs font-bold text-secondary uppercase tracking-wider shrink-0 mt-0.5">Форматы</span>
                      <span className="text-xs text-muted-foreground">{d.formats}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-xs font-bold text-secondary uppercase tracking-wider shrink-0 mt-0.5">Для кого</span>
                      <span className="text-xs text-muted-foreground">{d.audience}</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Directions;
