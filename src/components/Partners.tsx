import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Award, Users, Megaphone, ArrowUpRight } from "lucide-react";

const benefits = [
  {
    icon: TrendingUp,
    title: "Репутационный капитал",
    desc: "Участие в значимых проектах усиливает бренд и повышает доверие аудитории.",
    num: "01",
  },
  {
    icon: Award,
    title: "Социальный эффект",
    desc: "Реальный вклад в развитие сообществ, культуры и образования.",
    num: "02",
  },
  {
    icon: Users,
    title: "Доступ к сообществу",
    desc: "Расширение сети контактов среди лидеров мнений, НКО и государственных структур.",
    num: "03",
  },
  {
    icon: Megaphone,
    title: "Медийное покрытие",
    desc: "Совместные проекты получают широкое освещение в медиа и социальных сетях.",
    num: "04",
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
    <section id="partners" className="py-28 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-16"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 max-w-[60px] bg-secondary" />
            <span className="text-sm font-semibold text-secondary uppercase tracking-[0.2em]">Партнёрам</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground max-w-3xl">
            Инвестиция в будущее, которое приносит
            <span className="text-secondary"> дивиденды</span> уже сегодня
          </h2>
        </motion.div>

        {/* Benefits - horizontal cards with number */}
        <div className="space-y-4 mb-16">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ x: 8 }}
              className="group flex items-center gap-6 md:gap-8 rounded-2xl bg-card border border-border/50 p-6 md:p-8 hover:shadow-card-hover hover:border-primary/20 transition-all duration-500 cursor-default"
            >
              <span className="font-display text-4xl md:text-5xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors shrink-0">
                {b.num}
              </span>
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                <b.icon className="text-primary" size={22} />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg md:text-xl font-bold text-foreground mb-1">{b.title}</h3>
                <p className="text-sm text-muted-foreground">{b.desc}</p>
              </div>
              <ArrowUpRight className="text-muted-foreground/30 group-hover:text-primary transition-colors shrink-0 hidden md:block" size={24} />
            </motion.div>
          ))}
        </div>

        {/* Formats + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="relative"
        >
          <div className="absolute -inset-2 bg-gradient-accent rounded-3xl blur-xl opacity-10" />
          <div className="relative bg-card rounded-3xl p-10 md:p-12 border border-border/50 shadow-card">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">
                  Форматы партнёрства
                </h3>
                <div className="space-y-3">
                  {formats.map((f, i) => (
                    <motion.div
                      key={f}
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.6 + i * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-2 h-2 rounded-full bg-gradient-accent shrink-0" />
                      <span className="text-foreground/80">{f}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="text-center md:text-right">
                <p className="text-muted-foreground mb-6">
                  Готовы обсудить сотрудничество? Мы подберём оптимальный формат для вашего бизнеса.
                </p>
                <a
                  href="#contacts"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-accent px-10 py-4 text-base font-bold text-primary-foreground hover:shadow-glow hover:scale-105 transition-all duration-300"
                >
                  Связаться с нами
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Partners;
