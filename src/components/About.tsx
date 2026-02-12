import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Eye, Users, Shield, Sparkles } from "lucide-react";

const values = [
  { icon: Heart, title: "Доверие", desc: "Открытость и прозрачность во всём, что мы делаем" },
  { icon: Sparkles, title: "Созидание", desc: "Каждый проект — шаг к лучшему будущему" },
  { icon: Users, title: "Партнёрство", desc: "Совместная работа ради общих целей" },
  { icon: Shield, title: "Ответственность", desc: "Каждое решение обоснованно и взвешено" },
  { icon: Eye, title: "Культура будущего", desc: "Формируем наследие для следующих поколений" },
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="about" className="py-24 bg-warm">
      <div className="container mx-auto px-4" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-6">
              О фонде
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">Кто мы.</strong> Мы — команда людей, объединённых верой в то, что каждый может стать частью позитивных перемен. Фонд Созидания — платформа для тех, кто готов действовать.
              </p>
              <p>
                <strong className="text-foreground">Почему мы созданы.</strong> Мы увидели разрыв между идеями и их реализацией. Талантливые люди и проекты нуждаются не только в деньгах, но и в инфраструктуре, партнёрствах и системной поддержке.
              </p>
              <p>
                <strong className="text-foreground">Наше видение.</strong> Мир, в котором социальное воздействие — не побочный эффект, а осознанная цель каждого проекта и каждого партнёрства.
              </p>
            </div>

            {/* Founder */}
            <div className="mt-10 flex items-center gap-5 rounded-xl bg-card p-6 shadow-card">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <span className="font-display text-2xl font-bold text-primary">АИ</span>
              </div>
              <div>
                <div className="font-display text-lg font-semibold text-foreground">
                  Александр Иванов
                </div>
                <div className="text-sm text-muted-foreground">Основатель фонда</div>
              </div>
            </div>
          </motion.div>

          {/* Right — Values */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-8">
              Наши ценности
            </h3>
            <div className="space-y-5">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <v.icon className="text-secondary" size={20} />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{v.title}</div>
                    <div className="text-sm text-muted-foreground">{v.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
