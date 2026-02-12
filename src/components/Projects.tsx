import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { CheckCircle, Clock, Lightbulb, ArrowRight, Zap } from "lucide-react";

type Category = "done" | "active" | "planned";

const categories: { key: Category; label: string; icon: typeof CheckCircle; color: string }[] = [
  { key: "done", label: "Реализованные", icon: CheckCircle, color: "bg-secondary text-secondary-foreground" },
  { key: "active", label: "Текущие", icon: Clock, color: "bg-primary text-primary-foreground" },
  { key: "planned", label: "Планируемые", icon: Lightbulb, color: "bg-coral text-coral-foreground" },
];

const projects: Record<Category, {
  title: string; idea: string; goal: string; format: string; effect: string; partners?: string;
}[]> = {
  done: [
    {
      title: "Арт-фестиваль «Горизонт»",
      idea: "Объединить художников из 10 регионов для совместного творчества",
      goal: "Развитие межрегионального культурного диалога",
      format: "Фестиваль, 5 дней, 40 художников",
      effect: "3 000+ посетителей, 12 совместных работ",
      partners: "Министерство культуры, Gallery One",
    },
    {
      title: "Программа «Второй шанс»",
      idea: "Социальная реабилитация через творчество",
      goal: "Помочь 200 участникам обрести новые навыки",
      format: "12-недельный курс, мастерские, наставничество",
      effect: "187 выпускников, 40% трудоустроены",
    },
  ],
  active: [
    {
      title: "Образовательный хаб «Будущее»",
      idea: "Создание пространства для обмена знаниями и навыками",
      goal: "Открытая площадка для лекций и воркшопов",
      format: "Еженедельные мероприятия, онлайн и офлайн",
      effect: "500+ регулярных участников",
      partners: "TechEd Foundation",
    },
  ],
  planned: [
    {
      title: "Международный обмен «Мосты»",
      idea: "Культурный обмен между Россией и странами СНГ",
      goal: "Развитие международного сотрудничества",
      format: "Резиденции, совместные проекты",
      effect: "Ожидается: 100+ участников из 5 стран",
    },
  ],
};

const Projects = () => {
  const [active, setActive] = useState<Category>("done");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="projects" className="py-28 bg-foreground relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, hsl(var(--background)) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      </div>

      <div className="container mx-auto px-4 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-14"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold text-background mb-4">
            Проекты фонда
          </h2>
          <p className="text-background/50 text-lg max-w-2xl mx-auto">
            Реальные кейсы и инициативы, которые меняют жизнь людей.
          </p>
        </motion.div>

        {/* Pill tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex bg-background/10 backdrop-blur-sm rounded-2xl p-1.5 gap-1">
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => setActive(c.key)}
                className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold transition-all duration-300 ${
                  active === c.key
                    ? `${c.color} shadow-lg scale-105`
                    : "text-background/60 hover:text-background/80 hover:bg-background/5"
                }`}
              >
                <c.icon size={16} />
                {c.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          >
            {projects[active].map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                className="group relative bg-background/5 backdrop-blur-sm rounded-3xl border border-background/10 p-8 hover:bg-background/10 transition-all duration-500"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Zap className="text-primary" size={18} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-background">{p.title}</h3>
                </div>

                <div className="space-y-3 text-sm">
                  {[
                    { label: "Идея", value: p.idea },
                    { label: "Цель", value: p.goal },
                    { label: "Формат", value: p.format },
                    { label: "Эффект", value: p.effect },
                    ...(p.partners ? [{ label: "Партнёры", value: p.partners }] : []),
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-2">
                      <span className="text-primary font-bold shrink-0 min-w-[70px]">{item.label}</span>
                      <span className="text-background/70">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-2 text-primary text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Подробнее</span>
                  <ArrowRight size={14} />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
