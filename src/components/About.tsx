import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Eye, Users, Shield, Sparkles, Quote } from "lucide-react";

const values = [
  { icon: Heart, title: "Доверие", desc: "Открытость и прозрачность во всём, что мы делаем", gradient: "from-primary/20 to-coral/20" },
  { icon: Sparkles, title: "Созидание", desc: "Каждый проект — шаг к лучшему будущему", gradient: "from-gold/20 to-primary/20" },
  { icon: Users, title: "Партнёрство", desc: "Совместная работа ради общих целей", gradient: "from-secondary/20 to-teal/20" },
  { icon: Shield, title: "Ответственность", desc: "Каждое решение обоснованно и взвешено", gradient: "from-coral/20 to-gold/20" },
  { icon: Eye, title: "Культура будущего", desc: "Формируем наследие для следующих поколений", gradient: "from-teal/20 to-secondary/20" },
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="about" className="py-28 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-warm to-transparent opacity-50" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        {/* Section header - full width, dramatic */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-20"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 max-w-[60px] bg-primary" />
            <span className="text-sm font-semibold text-primary uppercase tracking-[0.2em]">О фонде</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight max-w-4xl">
            Мы верим, что каждый может стать частью
            <span className="text-primary"> перемен</span>
          </h2>
        </motion.div>

        {/* Three column text blocks */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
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

        {/* Values — horizontal scrolling cards */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-10 text-center">
            Наши ценности
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className={`relative rounded-2xl bg-gradient-to-br ${v.gradient} p-6 text-center cursor-default border border-border/50 backdrop-blur-sm`}
              >
                <div className="w-12 h-12 rounded-xl bg-card flex items-center justify-center mx-auto mb-3 shadow-sm">
                  <v.icon className="text-primary" size={22} />
                </div>
                <div className="font-display font-bold text-foreground text-sm">{v.title}</div>
                <div className="text-xs text-muted-foreground mt-1 leading-snug">{v.desc}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Founder — quote style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="relative max-w-3xl mx-auto"
        >
          <div className="absolute -top-6 -left-4 text-primary/10">
            <Quote size={80} />
          </div>
          <div className="relative bg-card rounded-3xl p-10 shadow-card border border-border/50">
            <p className="font-display text-lg md:text-xl text-foreground/80 italic leading-relaxed mb-6">
              «Мы существуем, чтобы идеи не оставались просто идеями — мы помогаем им стать реальностью, которая меняет жизнь людей к лучшему.»
            </p>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-accent flex items-center justify-center shrink-0">
                <span className="font-display text-xl font-bold text-primary-foreground">АИ</span>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-foreground">Александр Иванов</div>
                <div className="text-sm text-muted-foreground">Основатель фонда</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
