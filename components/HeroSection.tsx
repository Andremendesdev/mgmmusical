"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { whatsAppUrl } from "@/lib/whatsapp";

/* ─── animation helpers ─────────────────────────────────── */
const EASE_OUT = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE_OUT, delay },
  }),
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: (delay = 0) => ({
    opacity: 1,
    transition: { duration: 1, ease: "easeOut" as const, delay },
  }),
};

/* ─── decorative SVG bolt ───────────────────────────────── */
function LightningBolt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M28 2L4 44H22L20 78L44 36H26L28 2Z"
        fill="var(--neon)"
        stroke="var(--neon)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─── floating particle ─────────────────────────────────── */
function Spark({ x, y, delay }: { x: number; y: number; delay: number }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{ left: `${x}%`, top: `${y}%` }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.7, 0],
        scale: [0, 1, 0],
        y: [0, -40],
      }}
      transition={{
        duration: 2.5,
        delay,
        repeat: Infinity,
        repeatDelay: Math.random() * 4 + 2,
        ease: "easeOut",
      }}
    >
      <div
        className="w-1 h-1 rounded-full"
        style={{
          background: "var(--neon)",
          boxShadow: "0 0 6px 2px rgba(251,146,60,0.6)",
        }}
      />
    </motion.div>
  );
}

/* ─── stat item ─────────────────────────────────────────── */
function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span
        className="text-3xl md:text-4xl font-black tracking-tight leading-none"
        style={{
          fontFamily: "var(--font-bebas)",
          color: "var(--neon)",
        }}
      >
        {value}
      </span>
      <span className="text-xs uppercase tracking-[0.15em] text-zinc-400 font-medium">
        {label}
      </span>
    </div>
  );
}

/* ─── main component ─────────────────────────────────────── */
export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const bgY = useSpring(rawY, { stiffness: 80, damping: 20 });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  const sparks = [
    { x: 12, y: 20, delay: 0 },
    { x: 78, y: 15, delay: 0.8 },
    { x: 35, y: 70, delay: 1.4 },
    { x: 88, y: 60, delay: 2.1 },
    { x: 55, y: 30, delay: 0.4 },
    { x: 22, y: 55, delay: 1.8 },
    { x: 67, y: 80, delay: 0.6 },
    { x: 44, y: 88, delay: 2.6 },
  ];

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden flex flex-col"
      style={{ background: "var(--bg)" }}
    >
      {/* ── background ──────────────────────────────────────── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 0 }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.52]"
          style={{ backgroundImage: "url('/hero-guitar.jpg')" }}
          aria-hidden
        />
        {/* mobile gradients */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(to right, rgba(2,2,3,0.92) 0%, rgba(2,2,3,0.52) 45%, rgba(2,2,3,0.12) 75%, transparent 100%), linear-gradient(to bottom, rgba(2,2,3,0.3) 0%, transparent 30%, transparent 80%, var(--bg) 100%)",
          }}
        />
        {/* desktop gradients */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(to right, rgba(2,2,3,0.97) 0%, rgba(2,2,3,0.62) 38%, rgba(2,2,3,0.12) 68%, transparent 100%), linear-gradient(to bottom, rgba(2,2,3,0.25) 0%, transparent 22%, transparent 75%, var(--bg) 100%)",
          }}
        />
      </div>

      {/* ambient orb left */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: "-15%",
          top: "10%",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(251,146,60,0.07) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      {/* ambient orb right */}
      <div
        className="absolute pointer-events-none"
        style={{
          right: "-10%",
          bottom: "5%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(251,146,60,0.05) 0%, transparent 70%)",
          borderRadius: "50%",
        }}
      />

      {/* diagonal slash accent */}
      <motion.div
        className="absolute pointer-events-none"
        style={{ y: bgY }}
        initial={{ opacity: 0, scaleY: 0 }}
        animate={{ opacity: 1, scaleY: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      >
        <div
          style={{
            position: "absolute",
            right: "8%",
            top: "-5%",
            width: "3px",
            height: "110vh",
            background:
              "linear-gradient(to bottom, transparent, rgba(251,146,60,0.5) 30%, rgba(251,146,60,0.8) 50%, rgba(251,146,60,0.5) 70%, transparent)",
            transform: "rotate(12deg)",
            transformOrigin: "top center",
            boxShadow: "0 0 20px rgba(251,146,60,0.3)",
          }}
        />
      </motion.div>

      {/* second line */}
      <motion.div
        className="absolute pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.6 }}
      >
        <div
          style={{
            position: "absolute",
            right: "12%",
            top: "-5%",
            width: "1px",
            height: "110vh",
            background:
              "linear-gradient(to bottom, transparent, rgba(251,146,60,0.2) 40%, rgba(251,146,60,0.3) 55%, transparent)",
            transform: "rotate(12deg)",
            transformOrigin: "top center",
          }}
        />
      </motion.div>

      {/* sparks */}
      <div className="absolute inset-0 pointer-events-none">
        {sparks.map((s, i) => (
          <Spark key={i} {...s} />
        ))}
      </div>

      {/* ── main content ─────────────────────────────────────── */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 flex-1 flex flex-col justify-center px-6 md:px-12 lg:px-20 pt-36 pb-24 max-md:translate-y-2 md:pt-32 md:translate-y-0"
      >
        {/* badge */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="show"
          custom={0.2}
          className="mb-6"
        >
          <div
            className="inline-flex items-center gap-2.5 rounded-full px-4 py-2"
            style={{
              background: "rgba(251,146,60,0.08)",
              border: "1px solid rgba(251,146,60,0.45)",
              boxShadow: "0 0 20px rgba(251,146,60,0.12)",
            }}
          >
            <motion.span
              className="block h-2 w-2 shrink-0 rounded-full"
              style={{
                background: "var(--neon)",
                boxShadow: "0 0 8px rgba(251,146,60,0.55)",
              }}
              animate={{ opacity: [1, 0.35, 1] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden
            />
            <span
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--neon)]"
            >
              Há mais de 20 anos no Brasil
            </span>
          </div>
        </motion.div>

        {/* headline */}
        <div className="relative">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.35}
            className="leading-[0.88] uppercase font-black text-[clamp(4.5rem,16vw,14rem)] md:text-[clamp(3.15rem,11.2vw,9.8rem)]"
            style={{
              fontFamily: "var(--font-bebas)",
              color: "#ffffff",
              letterSpacing: "0.02em",
            }}
          >
            MGM
          </motion.h1>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.48}
            className="leading-[0.88] uppercase font-black relative text-[clamp(4.5rem,16vw,14rem)] md:text-[clamp(3.15rem,11.2vw,9.8rem)]"
            style={{
              fontFamily: "var(--font-bebas)",
              color: "var(--neon)",
              letterSpacing: "0.02em",
              textShadow:
                "0 0 24px rgba(251,146,60,0.28), 0 0 48px rgba(251,146,60,0.1)",
            }}
          >
            Musical
            {/* decorative bolt inline */}
            <motion.span
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.9,
                type: "spring",
                stiffness: 200,
              }}
              className="inline-block ml-4 align-middle"
            >
              <LightningBolt className="inline-block h-20 w-12 md:h-[5.6rem] md:w-[3.5rem]" />
            </motion.span>
          </motion.h1>
        </div>

        {/* descriptor + CTA row */}
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:gap-16">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.6}
            className="max-w-xl"
          >
            <p
              className="text-lg md:text-xl leading-relaxed"
              style={{ color: "#a1a1aa" }}
            >
              Nas Lojas MGM você encontra os melhores instrumentos musicais e equipamentos de
              áudio, com atendimento de quem realmente entende.
            </p>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.72}
            className="flex w-full flex-row gap-3 md:w-auto md:shrink-0"
          >
            <motion.a
              href="#cardapio"
              whileHover={{
                scale: 1.04,
                boxShadow: "0 0 30px rgba(251,146,60,0.5)",
              }}
              whileTap={{ scale: 0.97 }}
              className="flex flex-[1.55] items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-bold uppercase tracking-[0.1em] transition-colors duration-300 md:flex-none md:gap-2.5 md:px-9 md:py-5 md:text-base md:tracking-[0.12em]"
              style={{
                background: "var(--neon)",
                color: "#000",
                boxShadow: "0 0 20px rgba(251,146,60,0.3)",
              }}
            >
              Ver Instrumentos
              <ArrowRight className="h-4 w-4 shrink-0 md:h-[1.125rem] md:w-[1.125rem]" strokeWidth={2.5} aria-hidden />
            </motion.a>

            <motion.a
              href={whatsAppUrl("Olá! Gostaria de mais informações sobre a MGM Musical.")}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.04,
                borderColor: "rgba(251,146,60,0.6)",
                color: "var(--neon)",
              }}
              whileTap={{ scale: 0.97 }}
              className="flex flex-[0.95] items-center justify-center rounded-xl border px-4 py-4 text-sm font-bold uppercase tracking-[0.1em] text-white transition-all duration-300 md:flex-none md:px-7 md:py-5 md:text-base md:tracking-[0.12em]"
              style={{
                background: "rgba(2,2,3,0.62)",
                backdropFilter: "blur(10px)",
                borderColor: "rgba(255,255,255,0.1)",
              }}
            >
              <span className="md:hidden">WhatsApp</span>
              <span className="hidden md:inline">Falar no WhatsApp</span>
            </motion.a>
          </motion.div>
        </div>

        {/* ── stats bar ──────────────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.85}
          className="mt-16 md:mt-20"
        >
          <div
            className="inline-flex items-center gap-8 md:gap-12 px-8 py-5 rounded-xl"
            style={{
              background: "rgba(255,255,255,0.03)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.07)",
              boxShadow: "0 0 0 1px rgba(251,146,60,0.05) inset",
            }}
          >
            <StatItem value="20+" label="Anos de mercado" />
            <div className="w-px h-10 bg-zinc-800" />
            <StatItem value="10k+" label="Clientes felizes" />
            <div className="w-px h-10 bg-zinc-800" />
            <StatItem value="500+" label="Produtos em estoque" />
          </div>
        </motion.div>
      </motion.div>

      {/* ── scroll cue ──────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-600">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8"
          style={{
            background:
              "linear-gradient(to bottom, rgba(251,146,60,0.6), transparent)",
          }}
        />
      </motion.div>

      {/* ── bottom edge gradient ─────────────────────────────── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(2,2,3,0.9) 0%, transparent 100%)",
        }}
      />
    </section>
  );
}
