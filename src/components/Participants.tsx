import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const steps = [
  "Заполните форму заявки",
  "Наша команда рассмотрит проект в течение 10 дней",
  "Обсуждение деталей и формата поддержки",
  "Запуск проекта с сопровождением фонда",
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
    <section id="participants" className="py-24 bg-background">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Участникам и инициаторам
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            У вас есть идея, которая может изменить мир? Мы поможем реализовать её.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-6">
              Какие проекты мы поддерживаем
            </h3>
            <ul className="space-y-3 text-muted-foreground mb-8">
              <li>• Социальные и культурные инициативы</li>
              <li>• Образовательные программы</li>
              <li>• Проекты с измеримым социальным эффектом</li>
              <li>• Межрегиональные и международные инициативы</li>
            </ul>

            <h3 className="font-display text-xl font-bold text-foreground mb-4">
              Этапы отбора
            </h3>
            <div className="space-y-4">
              {steps.map((step, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-sm font-bold text-primary">{i + 1}</span>
                  </div>
                  <span className="text-muted-foreground">{step}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            {submitted ? (
              <div className="rounded-xl bg-card p-10 shadow-card text-center">
                <CheckCircle2 className="text-secondary mx-auto mb-4" size={48} />
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                  Заявка отправлена!
                </h3>
                <p className="text-muted-foreground">
                  Мы свяжемся с вами в течение 10 рабочих дней.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-xl bg-card p-8 shadow-card space-y-5"
              >
                <h3 className="font-display text-xl font-bold text-foreground mb-2">
                  Подать заявку
                </h3>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Имя *</label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Ваше имя"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Email *</label>
                  <input
                    type="email"
                    required
                    maxLength={255}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Направление *</label>
                  <select
                    required
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Выберите направление</option>
                    {directionOptions.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Описание проекта *</label>
                  <textarea
                    required
                    maxLength={2000}
                    rows={4}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    placeholder="Расскажите о вашем проекте..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Дополнительные материалы</label>
                  <input
                    type="url"
                    maxLength={500}
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Ссылка на презентацию или документ"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:shadow-glow transition-all"
                >
                  <Send size={16} />
                  Отправить заявку
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Participants;
