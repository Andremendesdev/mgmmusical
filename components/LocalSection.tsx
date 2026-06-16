"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const photos = [
  {
    id: 1,
    src: "/images/foto1.png",
    alt: "Cliente satisfeito com trompete na MGM Musical",
  },
  {
    id: 2,
    src: "/images/foto2.png",
    alt: "Cliente satisfeito com viola caipira na loja",
  },
  {
    id: 3,
    src: "/images/foto3.png",
    alt: "Equipe e clientes satisfeitos na MGM Musical",
  },
  {
    id: 4,
    src: "/images/foto4.png",
    alt: "Atendimento personalizado com violão clássico",
  },
];

function PhotoCard({
  photo,
  index,
}: {
  photo: (typeof photos)[0];
  index: number;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: EASE, delay: index * 0.08 }}
      whileHover={{ y: -3 }}
      className="group relative overflow-hidden rounded-xl bg-zinc-900"
      style={{
        border: "1px solid rgba(255,255,255,0.07)",
        boxShadow: "0 4px 20px rgba(0,0,0,0.35)",
      }}
    >
      <div className="relative aspect-[3/4] w-full">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-contain object-center transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    </motion.figure>
  );
}

export function LocalSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section
      id="local"
      className="relative w-full overflow-hidden py-16 md:py-20"
      style={{ background: "var(--bg)" }}
    >
      <div
        className="pointer-events-none absolute left-0 right-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgba(251,146,60,0.2) 30%, rgba(251,146,60,0.35) 50%, rgba(251,146,60,0.2) 70%, transparent)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 lg:px-20">
        <div ref={headerRef} className="mb-10 md:mb-14">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, ease: EASE }}
            className="mb-4 flex items-center gap-3"
          >
            <span
              className="block h-px w-8"
              style={{ background: "var(--neon)" }}
            />
            <span
              className="text-xs font-bold uppercase tracking-[0.25em]"
              style={{ color: "var(--neon)" }}
            >
              Clientes Satisfeitos
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: EASE, delay: 0.08 }}
          >
            <h2
              className="uppercase leading-none text-white"
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: "clamp(2.75rem, 7vw, 5rem)",
                letterSpacing: "0.02em",
              }}
            >
              Um Espaço Feito
              <br />
              <span
                style={{
                  color: "var(--neon)",
                  textShadow: "0 0 24px rgba(251,146,60,0.35)",
                }}
              >
                Para Músicos
              </span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <PhotoCard key={photo.id} photo={photo} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
