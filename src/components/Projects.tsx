import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Zap, ChevronLeft, ChevronRight } from "lucide-react";

const projects = [
  {
    title: "Арт-фестиваль «Горизонт»",
    idea: "Объединить художников из 10 регионов для совместного творчества",
    goal: "Развитие межрегионального культурного диалога",
    format: "Фестиваль, 5 дней, 40 художников",
    effect: "3 000+ посетителей, 12 совместных работ",
    partners: "Министерство культуры, Gallery One",
    status: "Реализован",
    statusColor: "bg-secondary text-secondary-foreground",
  },
  {
    title: "Программа «Второй шанс»",
    idea: "Социальная реабилитация через творчество",
    goal: "Помочь 200 участникам обрести новые навыки",
    format: "12-недельный курс, мастерские, наставничество",
    effect: "187 выпускников, 40% трудоустроены",
    status: "Реализован",
    statusColor: "bg-secondary text-secondary-foreground",
  },
  {
    title: "Образовательный хаб «Будущее»",
    idea: "Создание пространства для обмена знаниями и навыками",
    goal: "Открытая площадка для лекций и воркшопов",
    format: "Еженедельные мероприятия, онлайн и офлайн",
    effect: "500+ регулярных участников",
    partners: "TechEd Foundation",
    status: "Активный",
    statusColor: "bg-primary text-primary-foreground",
  },
  {
    title: "Международный обмен «Мосты»",
    idea: "Культурный обмен между Россией и странами СНГ",
    goal: "Развитие международного сотрудничества",
    format: "Резиденции, совместные проекты",
    effect: "Ожидается: 100+ участников из 5 стран",
    status: "Планируется",
    statusColor: "bg-coral text-coral-foreground",
  },
];

const Projects = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScroll, 400);
    }
  };

  return (
    <section id="projects" className="py-20 md:py-28 bg-foreground relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, hsl(var(--background)) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      </div>

      <div className="container mx-auto px-4 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-10 md:mb-14"
        >
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold text-background mb-4">
            Проекты фонда
          </h2>
          <p className="text-background/50 text-lg max-w-2xl mx-auto">
            Реальные кейсы и инициативы, которые меняют жизнь людей.
          </p>
        </motion.div>

        {/* Carousel navigation */}
        <div className="flex justify-end gap-2 mb-6">
          <button
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            className={`w-10 h-10 md:w-12 md:h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
              canScrollLeft
                ? "border-background/30 text-background hover:bg-background/10"
                : "border-background/10 text-background/20 cursor-not-allowed"
            }`}
            aria-label="Назад"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            className={`w-10 h-10 md:w-12 md:h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
              canScrollRight
                ? "border-background/30 text-background hover:bg-background/10"
                : "border-background/10 text-background/20 cursor-not-allowed"
            }`}
            aria-label="Вперёд"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Horizontal scrolling cards */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="group relative bg-background/5 backdrop-blur-sm rounded-3xl border border-background/10 p-7 md:p-8 hover:bg-background/10 transition-all duration-500 min-w-[320px] sm:min-w-[380px] md:min-w-[420px] snap-start flex-shrink-0"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
                  <Zap className="text-primary" size={18} />
                </div>
                <h3 className="font-display text-lg md:text-xl font-bold text-background flex-1">{p.title}</h3>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${p.statusColor} shrink-0`}>
                  {p.status}
                </span>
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
