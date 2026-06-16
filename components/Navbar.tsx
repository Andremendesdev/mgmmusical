"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Guitar } from "lucide-react";
import { whatsAppUrl, WHATSAPP_PHONE } from "@/lib/whatsapp";

const WHATSAPP_MESSAGE =
  "Olá! Gostaria de mais informações sobre os instrumentos da MGM Musical.";

const links = [
  { label: "Catálogo", href: "/#cardapio" },
  { label: "Loja", href: "/#local" },
  { label: "Avaliações", href: "/#avaliacoes" },
  { label: "Contato", href: "/#contato" },
];

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="group relative py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 transition-colors duration-300 hover:text-white"
    >
      {label}
      <span
        className="absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-300 ease-out group-hover:w-full"
        style={{ background: "var(--neon)" }}
      />
    </a>
  );
}

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed bottom-0 right-0 top-0 z-50 flex w-[80vw] max-w-sm flex-col"
            style={{
              background: "var(--surface)",
              borderLeft: "1px solid rgba(251,146,60,0.1)",
            }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between border-b border-white/5 px-8 pb-6 pt-8">
              <div className="flex items-center gap-2.5">
                <Guitar className="h-8 w-6 text-[var(--neon)]" strokeWidth={2} aria-hidden />
                <span
                  className="text-lg font-black uppercase text-white"
                  style={{
                    fontFamily: "var(--font-bebas)",
                    letterSpacing: "0.18em",
                  }}
                >
                  MGM Musical
                </span>
              </div>
              <button
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full text-zinc-400 transition-colors hover:text-white"
                style={{ background: "rgba(255,255,255,0.05)" }}
                aria-label="Fechar menu"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 px-8 py-8">
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={onClose}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.1 + i * 0.06,
                  }}
                  className="group flex items-center justify-between border-b py-4 text-white transition-colors duration-300 hover:text-[var(--neon)]"
                  style={{ borderColor: "rgba(255,255,255,0.05)" }}
                >
                  <span
                    className="text-2xl font-black uppercase"
                    style={{ fontFamily: "var(--font-bebas)", letterSpacing: "0.06em" }}
                  >
                    {link.label}
                  </span>
                  <svg
                    className="h-4 w-4 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="var(--neon)"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.a>
              ))}
            </nav>

            <motion.div
              className="px-8 pb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <a
                href={whatsAppUrl(WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex w-full items-center justify-center gap-2.5 rounded-2xl py-4 text-sm font-bold uppercase tracking-[0.12em] transition-all duration-300 active:scale-95"
                style={{
                  background: "var(--neon)",
                  color: "#000",
                  boxShadow: "0 0 24px rgba(251,146,60,0.3)",
                }}
              >
                <WhatsAppIcon className="h-5 w-5" />
                Falar no WhatsApp
              </a>
              <p className="mt-4 text-center text-[10px] uppercase tracking-[0.15em] text-zinc-600">
                Atendimento personalizado · Sem compromisso
              </p>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const phoneDisplay = WHATSAPP_PHONE.replace(/^55(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");

  return (
    <>
      <motion.header
        className="fixed left-0 right-0 top-0 z-30"
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          style={{
            height: "2px",
            background:
              "linear-gradient(90deg, transparent, var(--neon) 40%, var(--neon) 60%, transparent)",
            transformOrigin: "left",
          }}
        />

        <div
          className="flex items-center justify-between px-6 transition-all duration-500 md:px-12 lg:px-20"
          style={{
            height: scrolled ? "64px" : "80px",
            background: scrolled
              ? "rgba(2,2,3,0.85)"
              : "linear-gradient(to bottom, rgba(2,2,3,0.7) 0%, transparent 100%)",
            backdropFilter: scrolled ? "blur(20px)" : "none",
            WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
            borderBottom: scrolled
              ? "1px solid rgba(255,255,255,0.06)"
              : "1px solid transparent",
          }}
        >
          <a href="/" className="flex shrink-0 items-center gap-2.5">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <Guitar className="h-8 w-6 text-[var(--neon)]" strokeWidth={2} aria-hidden />
            </motion.div>
            <span
              className="font-black uppercase text-white"
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: scrolled ? "1.3rem" : "1.5rem",
                letterSpacing: "0.18em",
                transition: "font-size 0.4s ease",
              }}
            >
              MGM{" "}
              <span style={{ color: "var(--neon)" }}>Musical</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {links.map((link) => (
              <NavLink key={link.label} {...link} />
            ))}
          </nav>

          <div className="hidden items-center gap-4 md:flex">
            <a
              href={whatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] text-zinc-500 transition-colors duration-300 hover:text-zinc-300"
            >
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path
                  d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.37a16 16 0 006.72 6.72l1.83-1.34a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {phoneDisplay}
            </a>

            <motion.a
              href={whatsAppUrl(WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 28px rgba(251,146,60,0.5)",
              }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors duration-300"
              style={{
                background: "var(--neon)",
                color: "#000",
                boxShadow: "0 0 16px rgba(251,146,60,0.25)",
              }}
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span className="hidden lg:inline">Falar no WhatsApp</span>
              <span className="lg:hidden">WhatsApp</span>
            </motion.a>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setMobileOpen(true)}
              className="group flex flex-col gap-[5px] p-2"
              aria-label="Abrir menu"
            >
              <span
                className="block h-px transition-all duration-300 group-hover:w-6"
                style={{ width: "24px", background: "#fff" }}
              />
              <span
                className="block h-px transition-all duration-300"
                style={{ width: "16px", background: "var(--neon)" }}
              />
              <span
                className="block h-px transition-all duration-300 group-hover:w-6"
                style={{ width: "24px", background: "#fff" }}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
