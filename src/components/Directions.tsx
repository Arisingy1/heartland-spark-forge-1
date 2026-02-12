import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Palette, Sprout, Handshake, Globe, PartyPopper, BookOpen } from "lucide-react";

const directions = [
  {
    icon: Palette,
    title: "Культура и искусство",
    desc: "Поддержка культурных и художественных проектов: выставки, арт-резиденции, публичные инсталляции.",
    formats: "Выставки, фестивали, арт-резиденции",
    audience: "Художники, кураторы, культурные организации",
  },
  {
    icon: Sprout,
    title: "Социальные инициативы",
    desc: "Реабилитационные программы, инклюзивные проекты и программы социальной адаптации.",
    formats: "Программы, мастерские, терапевтические сессии",
    audience: "НКО, социальные предприниматели, волонтёры",
  },
  {
    icon: Handshake,
    title: "Бизнес и импакт",
    desc: "Интеграция бизнеса и социального воздействия для устойчивого развития сообществ.",
    formats: "Акселераторы, менторские программы, хакатоны",
    audience: "Предприниматели, корпорации, стартапы",
  },
  {
    icon: Globe,
    title: "Международные проекты",
    desc: "Межрегиональные и международные инициативы, расширяющие горизонты сотрудничества.",
    formats: "Обмены, конференции, совместные проекты",
    audience: "Международные фонды и организации",
  },
  {
    icon: PartyPopper,
    title: "Фестивали и события",
    desc: "Организация фестивалей, событий и образовательных форматов для широкой аудитории.",
    formats: "Фестивали, форумы, public talks",
    audience: "Широкая аудитория, СМИ, сообщества",
  },
  {
    icon: BookOpen,
    title: "Образование",
    desc: "Образовательные проекты, развивающие навыки и компетенции будущего.",
    formats: "Курсы, лекции, воркшопы, стипендии",
    audience: "Студенты, педагоги, исследователи",
  },
];

const Directions = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="directions" className="py-24 bg-background">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Направления деятельности
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Мы работаем в сферах, где культура, бизнес и общество пересекаются для создания устойчивых изменений.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {directions.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group rounded-xl border border-border bg-card p-8 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <d.icon className="text-primary" size={28} />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {d.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{d.desc}</p>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="font-semibold text-secondary">Форматы:</span>{" "}
                  <span className="text-muted-foreground">{d.formats}</span>
                </div>
                <div>
                  <span className="font-semibold text-secondary">Для кого:</span>{" "}
                  <span className="text-muted-foreground">{d.audience}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Directions;
