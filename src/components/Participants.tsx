import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, CheckCircle2, Rocket, FileCheck, MessageSquare, Play } from "lucide-react";

const steps = [
  { icon: Send, title: "Подайте заявку", desc: "Заполните форму с описанием вашего проекта" },
  { icon: FileCheck, title: "Экспертиза", desc: "Наша команда рассмотрит проект за 10 дней" },
  { icon: MessageSquare, title: "Обсуждение", desc: "Детали и формат поддержки" },
  { icon: Play, title: "Запуск", desc: "Старт проекта с сопровождением фонда" },
];

const directionOptions = [
  "Культура и искусство",
  "Социальные инициативы",
  "Бизнес и импакт",
  "Международные проекты",
  "Фестивали и события",
  "Образование",
];

const Participants = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="participants" className="py-28 bg-warm relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,hsl(var(--gold)/0.08),transparent_50%)]" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-coral/10 px-5 py-2 mb-6">
            <Rocket className="text-coral" size={16} />
            <span className="text-sm font-semibold text-coral">Для инициаторов проектов</span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-4">
            Подайте свой проект
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            У вас есть идея, которая может изменить мир? Мы поможем реализовать её.
          </p>
        </motion.div>

        {/* Steps - horizontal timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20 max-w-4xl mx-auto"
        >
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="relative text-center"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-7 left-[60%] right-[-40%] h-0.5 bg-gradient-to-r from-primary/30 to-primary/10" />
              )}
              <div className="relative z-10 w-14 h-14 rounded-2xl bg-card border border-border shadow-card flex items-center justify-center mx-auto mb-3">
                <step.icon className="text-primary" size={22} />
              </div>
              <div className="font-display font-bold text-foreground text-sm mb-1">{step.title}</div>
              <div className="text-xs text-muted-foreground">{step.desc}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto"
        >
          {submitted ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="rounded-3xl bg-card p-12 shadow-card text-center border border-border/50"
            >
              <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="text-secondary" size={40} />
              </div>
              <h3 className="font-display text-3xl font-bold text-foreground mb-3">
                Заявка отправлена!
              </h3>
              <p className="text-muted-foreground text-lg">
                Мы свяжемся с вами в течение 10 рабочих дней.
              </p>
            </motion.div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-card p-8 md:p-10 shadow-card border border-border/50 space-y-5"
            >
              <h3 className="font-display text-2xl font-bold text-foreground mb-4 text-center">
                Расскажите о проекте
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Имя *</label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    placeholder="Ваше имя"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-foreground mb-2">Email *</label>
                  <input
                    type="email"
                    required
                    maxLength={255}
                    className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    placeholder="email@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Направление *</label>
                <select
                  required
                  className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                >
                  <option value="">Выберите направление</option>
                  {directionOptions.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Описание проекта *</label>
                <textarea
                  required
                  maxLength={2000}
                  rows={4}
                  className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                  placeholder="Расскажите о вашем проекте..."
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-2">Дополнительные материалы</label>
                <input
                  type="url"
                  maxLength={500}
                  className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="Ссылка на презентацию или документ"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-accent px-6 py-4 text-base font-bold text-primary-foreground hover:shadow-glow hover:scale-[1.02] transition-all duration-300"
              >
                <Send size={18} />
                Отправить заявку
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Participants;
