import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Award, Users, Megaphone } from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "Репутационный капитал",
    desc: "Участие в значимых проектах усиливает бренд и повышает доверие аудитории.",
  },
  {
    icon: Award,
    title: "Социальный эффект",
    desc: "Реальный вклад в развитие сообществ, культуры и образования.",
  },
  {
    icon: Users,
    title: "Доступ к сообществу",
    desc: "Расширение сети контактов среди лидеров мнений, НКО и государственных структур.",
  },
  {
    icon: Megaphone,
    title: "Медийное покрытие",
    desc: "Совместные проекты получают широкое освещение в медиа и социальных сетях.",
  },
];

const formats = [
  "Генеральное партнёрство",
  "Спонсорство проектов",
  "Программное партнёрство",
  "Информационное партнёрство",
  "Меценатство и благотворительность",
];

const Partners = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="partners" className="py-24 bg-warm">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Партнёрам и меценатам
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Сотрудничество с фондом — это инвестиция в будущее, которое приносит дивиденды уже сегодня.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-6 shadow-card text-center"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <b.icon className="text-primary" size={24} />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{b.title}</h3>
              <p className="text-sm text-muted-foreground">{b.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Formats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto bg-card rounded-xl p-8 shadow-card"
        >
          <h3 className="font-display text-xl font-semibold text-foreground mb-5 text-center">
            Форматы партнёрства
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {formats.map((f) => (
              <span
                key={f}
                className="rounded-full bg-secondary/10 text-secondary px-5 py-2 text-sm font-medium"
              >
                {f}
              </span>
            ))}
          </div>
          <div className="mt-6 text-center">
            <a
              href="#contacts"
              className="inline-block rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground hover:shadow-glow transition-all"
            >
              Связаться с нами
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;
