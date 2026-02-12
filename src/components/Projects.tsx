import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { CheckCircle, Clock, Lightbulb } from "lucide-react";

type Category = "done" | "active" | "planned";

const categories: { key: Category; label: string; icon: typeof CheckCircle }[] = [
  { key: "done", label: "Реализованные", icon: CheckCircle },
  { key: "active", label: "Текущие", icon: Clock },
  { key: "planned", label: "Планируемые", icon: Lightbulb },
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
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Проекты фонда
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Реальные кейсы и инициативы, которые меняют жизнь людей.
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setActive(c.key)}
              className={`flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold transition-all duration-200 ${
                active === c.key
                  ? "bg-primary text-primary-foreground shadow-glow"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <c.icon size={16} />
              {c.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {projects[active].map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card p-7 shadow-card hover:shadow-card-hover transition-shadow"
            >
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">{p.title}</h3>
              <div className="space-y-2 text-sm">
                <div><span className="font-semibold text-secondary">Идея:</span> <span className="text-muted-foreground">{p.idea}</span></div>
                <div><span className="font-semibold text-secondary">Цель:</span> <span className="text-muted-foreground">{p.goal}</span></div>
                <div><span className="font-semibold text-secondary">Формат:</span> <span className="text-muted-foreground">{p.format}</span></div>
                <div><span className="font-semibold text-secondary">Эффект:</span> <span className="text-muted-foreground">{p.effect}</span></div>
                {p.partners && (
                  <div><span className="font-semibold text-secondary">Партнёры:</span> <span className="text-muted-foreground">{p.partners}</span></div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
