import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { MapPin, Mail, Phone, Send, ArrowUpRight } from "lucide-react";

const contactInfo = [
  { icon: MapPin, label: "Адрес", value: "г. Москва, ул. Примерная, д. 1, офис 100" },
  { icon: Mail, label: "Email", value: "info@fond-sozidaniya.ru" },
  { icon: Phone, label: "Телефон", value: "+7 (495) 123-45-67" },
];

const Contacts = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contacts" className="py-28 bg-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,hsl(var(--primary)/0.08),transparent_50%)]" />

      <div className="container mx-auto px-4 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold text-background mb-4">
            Давайте создадим
            <span className="text-primary"> что-то</span> вместе
          </h2>
          <p className="text-background/50 text-lg">Мы всегда рады новым знакомствам и идеям.</p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Contact cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ x: 6 }}
                className="flex items-center gap-4 bg-background/5 backdrop-blur-sm rounded-2xl p-5 border border-background/10 group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                  <c.icon className="text-primary" size={20} />
                </div>
                <div>
                  <div className="text-xs text-background/40 font-semibold uppercase tracking-wider">{c.label}</div>
                  <div className="text-background/80 text-sm">{c.value}</div>
                </div>
              </motion.div>
            ))}

            {/* Social */}
            <div className="pt-4">
              <div className="text-xs text-background/40 font-semibold uppercase tracking-wider mb-3">Социальные сети</div>
              <div className="flex gap-3">
                {["Telegram", "VK", "YouTube"].map((s) => (
                  <motion.a
                    key={s}
                    href="#"
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="rounded-xl bg-background/5 border border-background/10 text-background/70 px-5 py-2.5 text-sm font-medium hover:bg-primary/20 hover:text-primary hover:border-primary/30 transition-all duration-300 inline-flex items-center gap-1"
                  >
                    {s}
                    <ArrowUpRight size={12} />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="pt-4 text-xs text-background/30 border-t border-background/10">
              <p className="mt-3">Благотворительный фонд «Созидание»</p>
              <p>ИНН: 7700000000 / ОГРН: 1234567890123</p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="lg:col-span-3"
          >
            {sent ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="rounded-3xl bg-background/5 backdrop-blur-sm border border-background/10 p-12 text-center"
              >
                <div className="w-20 h-20 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-6">
                  <Send className="text-secondary" size={32} />
                </div>
                <h3 className="font-display text-2xl font-bold text-background mb-2">Отправлено!</h3>
                <p className="text-background/50">Мы ответим вам в ближайшее время.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="rounded-3xl bg-background/5 backdrop-blur-sm border border-background/10 p-8 md:p-10 space-y-5">
                <h3 className="font-display text-2xl font-bold text-background mb-4">Напишите нам</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    maxLength={100}
                    placeholder="Ваше имя"
                    className="w-full rounded-xl bg-background/10 border border-background/10 px-4 py-3.5 text-sm text-background placeholder:text-background/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/30 transition-all"
                  />
                  <input
                    type="email"
                    required
                    maxLength={255}
                    placeholder="Email"
                    className="w-full rounded-xl bg-background/10 border border-background/10 px-4 py-3.5 text-sm text-background placeholder:text-background/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/30 transition-all"
                  />
                </div>
                <textarea
                  required
                  maxLength={1000}
                  rows={5}
                  placeholder="Ваше сообщение"
                  className="w-full rounded-xl bg-background/10 border border-background/10 px-4 py-3.5 text-sm text-background placeholder:text-background/30 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/30 transition-all resize-none"
                />
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-accent px-6 py-4 text-base font-bold text-primary-foreground hover:shadow-glow hover:scale-[1.02] transition-all duration-300"
                >
                  <Send size={18} />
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
