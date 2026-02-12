import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Mail, Phone, Send } from "lucide-react";

const Contacts = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contacts" className="py-24 bg-background">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold text-foreground mb-4">
            Контакты
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4">
              <MapPin className="text-primary shrink-0 mt-1" size={20} />
              <div>
                <div className="font-semibold text-foreground">Адрес</div>
                <div className="text-muted-foreground text-sm">г. Москва, ул. Примерная, д. 1, офис 100</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="text-primary shrink-0 mt-1" size={20} />
              <div>
                <div className="font-semibold text-foreground">Email</div>
                <div className="text-muted-foreground text-sm">info@fond-sozidaniya.ru</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Phone className="text-primary shrink-0 mt-1" size={20} />
              <div>
                <div className="font-semibold text-foreground">Телефон</div>
                <div className="text-muted-foreground text-sm">+7 (495) 123-45-67</div>
              </div>
            </div>

            <div className="pt-4">
              <div className="font-semibold text-foreground mb-3">Социальные сети</div>
              <div className="flex gap-3">
                {["Telegram", "VK", "YouTube"].map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-secondary/10 text-secondary px-4 py-2 text-sm font-medium cursor-pointer hover:bg-secondary/20 transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 text-xs text-muted-foreground border-t border-border">
              <p className="mt-4">Благотворительный фонд «Созидание»</p>
              <p>ИНН: 7700000000 / ОГРН: 1234567890123</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            {sent ? (
              <div className="rounded-xl bg-card p-10 shadow-card text-center">
                <Send className="text-secondary mx-auto mb-4" size={40} />
                <h3 className="font-display text-xl font-bold text-foreground mb-2">Сообщение отправлено!</h3>
                <p className="text-muted-foreground text-sm">Мы ответим вам в ближайшее время.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="rounded-xl bg-card p-8 shadow-card space-y-5">
                <h3 className="font-display text-xl font-bold text-foreground mb-2">Обратная связь</h3>
                <input
                  type="text"
                  required
                  maxLength={100}
                  placeholder="Ваше имя"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <input
                  type="email"
                  required
                  maxLength={255}
                  placeholder="Email"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <textarea
                  required
                  maxLength={1000}
                  rows={4}
                  placeholder="Ваше сообщение"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-secondary px-6 py-3.5 text-sm font-semibold text-secondary-foreground hover:opacity-90 transition-opacity"
                >
                  <Send size={16} />
                  Отправить
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
