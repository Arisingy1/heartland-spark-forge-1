import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// NOTE: Replace these with actual partner logos
// Place logo images in public/partners/ folder
const partnerLogos = [
  { name: "Партнёр 1", logo: "/partners/partner-1.png" },
  { name: "Партнёр 2", logo: "/partners/partner-2.png" },
  { name: "Партнёр 3", logo: "/partners/partner-3.png" },
  { name: "Партнёр 4", logo: "/partners/partner-4.png" },
  { name: "Партнёр 5", logo: "/partners/partner-5.png" },
  { name: "Партнёр 6", logo: "/partners/partner-6.png" },
];

const PartnerLogos = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-16 md:py-20 bg-background border-t border-border/50" ref={ref}>
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-10"
        >
          <h3 className="font-display text-xl md:text-2xl font-bold text-foreground/60 uppercase tracking-wider">
            Наши партнёры
          </h3>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 md:grid-cols-6 gap-6 md:gap-8 items-center justify-items-center max-w-5xl mx-auto"
        >
          {partnerLogos.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.05 }}
              whileHover={{ scale: 1.1 }}
              className="w-24 h-16 md:w-32 md:h-20 flex items-center justify-center grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-500"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-w-full max-h-full object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = "none";
                  const parent = target.parentElement;
                  if (parent && !parent.querySelector("span")) {
                    const span = document.createElement("span");
                    span.className = "text-xs text-muted-foreground font-medium text-center";
                    span.textContent = partner.name;
                    parent.appendChild(span);
                  }
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PartnerLogos;
