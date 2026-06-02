"use client";

import { useState, useRef, useMemo } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { categoryLabelPlural } from "@/lib/categories";
import type { Product } from "@/types";

/* ─── burger card ────────────────────────────────────────── */
function BurgerCard({ burger, index }: { burger: Product; index: number }) {
  const { addBurger } = useCart();
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleAdd = () => {
    addBurger({ id: burger.id, name: burger.name, price: burger.price });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.06,
      }}
      className="group relative flex flex-col rounded-xl overflow-hidden cursor-pointer border border-white/[0.07] transition-[border-color,box-shadow] duration-300 hover:border-amber-400"
      style={{
        background: "var(--surface)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
      }}
      whileHover={{
        y: -4,
        boxShadow:
          "0 12px 40px rgba(0,0,0,0.6), 0 0 20px rgba(251,191,36,0.12)",
        transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
      }}
    >
      {/* image — aspect-ratio garante proporção consistente em todos os tamanhos */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-zinc-900">
        {burger.imageUrl ? (
          <Image
            src={burger.imageUrl}
            alt={burger.name}
            fill
            unoptimized
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-zinc-800 text-zinc-600">
            <span className="text-[10px] uppercase tracking-[0.2em]">Sem imagem</span>
          </div>
        )}

        {/* overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(8,8,9,0.85) 0%, rgba(8,8,9,0.1) 55%, transparent 100%)",
          }}
        />

        {/* category badge */}
        <div
          className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-[0.1em]"
          style={{ background: "var(--neon)", color: "#000" }}
        >
          {categoryLabelPlural(burger.category)}
        </div>

        {/* like button */}
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            setLiked((v) => !v);
          }}
          whileTap={{ scale: 0.85 }}
          className="absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200"
          style={{
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          aria-label="Favoritar"
        >
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill={liked ? "var(--neon)" : "none"}
            stroke={liked ? "var(--neon)" : "rgba(255,255,255,0.6)"}
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </motion.button>
      </div>

      {/* content */}
      <div className="flex flex-col flex-1 p-3 sm:p-4 gap-2">
        {/* name */}
        <h3
          className="font-black uppercase tracking-tight leading-tight text-white"
          style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(1rem, 3.5vw, 1.3rem)" }}
        >
          {burger.name}
        </h3>

        {/* description — oculta no mobile para caber em 2 colunas */}
        <p className="hidden sm:block text-xs leading-relaxed text-zinc-500 line-clamp-2 flex-1">
          {burger.description}
        </p>

        {/* divider */}
        <div className="h-px bg-zinc-800" />

        {/* price + cta */}
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-black leading-none"
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(1.1rem, 3vw, 1.4rem)",
              color: "var(--neon)",
              textShadow: "0 0 16px rgba(234,179,8,0.3)",
            }}
          >
            R$ {burger.price.toFixed(2).replace(".", ",")}
          </span>

          <motion.button
            onClick={handleAdd}
            whileTap={{ scale: 0.93 }}
            className="flex items-center gap-1 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.08em] transition-all duration-300 shrink-0"
            style={
              added
                ? { background: "#22c55e", color: "#fff", boxShadow: "0 0 20px rgba(34,197,94,0.4)" }
                : { background: "var(--neon)", color: "#000", boxShadow: "0 0 16px rgba(234,179,8,0.2)" }
            }
            animate={added ? { scale: [1, 1.08, 1] } : {}}
            transition={{ duration: 0.25 }}
          >
            {added ? (
              <>
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="hidden sm:inline">Adicionado</span>
              </>
            ) : (
              <>
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                </svg>
                <span className="hidden sm:inline">Adicionar</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}

type BurgersSectionProps = {
  products: Product[];
  mode?: "preview" | "full";
  limit?: number;
  sectionId?: string;
  compact?: boolean;
};

/* ─── section ────────────────────────────────────────────── */
export function BurgersSection({
  products,
  mode = "full",
  limit = 6,
  sectionId,
  compact = false,
}: BurgersSectionProps) {
  const isPreview = mode === "preview";
  const [activeCategory, setActiveCategory] = useState("todos");
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, margin: "-80px" });

  const catalogProducts = useMemo(
    () => (isPreview ? products.slice(0, limit) : products),
    [products, isPreview, limit]
  );

  /* categorias geradas dinamicamente a partir dos produtos do banco */
  const categories = useMemo(() => {
    const slugs = Array.from(new Set(products.map((p) => p.category)));
    return [
      { id: "todos", label: "Todos" },
      ...slugs.map((slug) => ({ id: slug, label: categoryLabelPlural(slug) })),
    ];
  }, [products]);

  const filtered = isPreview
    ? catalogProducts
    : activeCategory === "todos"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const showViewAll = isPreview && products.length > limit;

  const categoryPills = !isPreview && (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <motion.button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            whileTap={{ scale: 0.93 }}
            className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.1em] transition-all duration-300"
            style={
              isActive
                ? {
                    background: "var(--neon)",
                    color: "#000",
                    boxShadow: "0 0 16px rgba(234,179,8,0.3)",
                  }
                : {
                    background: "rgba(255,255,255,0.05)",
                    color: "#71717a",
                    border: "1px solid rgba(255,255,255,0.08)",
                  }
            }
          >
            {cat.label}
          </motion.button>
        );
      })}
    </div>
  );

  return (
    <section
      className={`relative w-full overflow-hidden ${
        compact ? "pt-4 pb-20 md:pt-6" : "py-24 md:py-32"
      }`}
      style={{ background: "var(--bg)" }}
      id={sectionId}
    >
      {/* subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(234,179,8,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">

        {/* ── header ───────────────────────────────────────── */}
        {compact ? (
          !isPreview && (
            <div ref={headerRef} className="mb-6">
              {categoryPills}
            </div>
          )
        ) : (
          <div ref={headerRef} className="mb-12 md:mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 mb-5"
            >
              <span
                className="block h-px w-10"
                style={{ background: "var(--neon)" }}
              />
              <span
                className="text-xs uppercase tracking-[0.3em] font-semibold"
                style={{ color: "var(--neon)" }}
              >
                Cardápio — Burgers
              </span>
            </motion.div>

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              >
                <h2
                  className="uppercase leading-none text-white"
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "clamp(3rem, 8vw, 6rem)",
                    letterSpacing: "0.02em",
                  }}
                >
                  Burgers
                  <br />
                  <span
                    style={{
                      color: "var(--neon)",
                      textShadow: "0 0 30px rgba(234,179,8,0.4)",
                    }}
                  >
                    Gourmet
                  </span>
                </h2>
                <p className="mt-3 text-sm text-zinc-500 max-w-sm">
                  Ingredientes selecionados, receitas exclusivas, experiência
                  gastronômica de outro nível.
                </p>
              </motion.div>

              {!isPreview && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
                >
                  {categoryPills}
                </motion.div>
              )}
            </div>
          </div>
        )}

        {/* ── grid ─────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={isPreview ? "preview" : activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
          >
            {filtered.map((burger, i) => (
              <BurgerCard key={burger.id} burger={burger} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {isPreview && products.length > limit && (
          <p className="mt-6 text-center text-xs uppercase tracking-[0.15em] text-zinc-600">
            Mostrando {Math.min(limit, products.length)} de {products.length} itens
          </p>
        )}

        {products.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
              Cardápio em atualização. Volte em breve.
            </p>
          </div>
        )}

        {showViewAll && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="mt-14 flex justify-center"
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/cardapio"
                className="flex items-center gap-3 px-8 py-4 rounded-full text-sm font-bold uppercase tracking-[0.12em] border text-zinc-400 transition-all duration-300 hover:border-amber-500/50 hover:text-[var(--neon)]"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(10px)",
                  borderColor: "rgba(255,255,255,0.1)",
                }}
              >
                Ver Cardápio Completo
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
