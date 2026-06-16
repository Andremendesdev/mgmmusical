"use client";

import { useState, useRef, useMemo } from "react";
import Link from "next/link";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Drum, Guitar, Mic2, Piano } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { categoryLabelPlural } from "@/lib/categories";
import type { Product } from "@/types";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

/* ─── categorias do catálogo (vitrine) ───────────────────── */
const CATALOG_CATEGORIES = [
  {
    slug: "guitarras",
    title: "Guitarras & Baixos",
    subtitle: "Elétricas, acústicas, clássicas",
    icon: Guitar,
    image:
      "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=800&q=85&auto=format&fit=crop",
  },
  {
    slug: "baterias",
    title: "Baterias & Percussão",
    subtitle: "Acústicas, eletrônicas, kits completos",
    icon: Drum,
    image: "/images/cat-baterias.jpg",
  },
  {
    slug: "teclados",
    title: "Teclados & Pianos",
    subtitle: "Sintetizadores, digitais, MIDI",
    icon: Piano,
    image:
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&q=85&auto=format&fit=crop",
  },
  {
    slug: "audio",
    title: "Áudio Profissional",
    subtitle: "Microfones, interfaces, monitores",
    icon: Mic2,
    image: "/images/cat-audio.jpg",
  },
] as const;

/* ─── card de categoria ──────────────────────────────────── */
function CategoryCard({
  category,
  index,
}: {
  category: (typeof CATALOG_CATEGORIES)[number];
  index: number;
}) {
  const Icon = category.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: EASE, delay: index * 0.08 }}
    >
      <Link
        href={`/cardapio?categoria=${category.slug}`}
        className="group relative block aspect-[3/4] overflow-hidden rounded-xl border border-white/[0.07] transition-[border-color,box-shadow] duration-300 hover:border-orange-400/50"
        style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.4)" }}
      >
        <Image
          src={category.image}
          alt={category.title}
          fill
          unoptimized
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(2,2,3,0.92) 0%, rgba(2,2,3,0.35) 45%, rgba(2,2,3,0.08) 100%)",
          }}
        />

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <Icon
            className="mb-2.5 h-5 w-5 sm:h-6 sm:w-6"
            style={{ color: "var(--neon)" }}
            strokeWidth={1.75}
            aria-hidden
          />
          <h3
            className="uppercase leading-tight text-white"
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(1.1rem, 2.5vw, 1.45rem)",
              letterSpacing: "0.03em",
            }}
          >
            {category.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-zinc-500 sm:text-sm">
            {category.subtitle}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

/* ─── card de produto ────────────────────────────────────── */
function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addBurger } = useCart();
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);

  const handleAdd = () => {
    addBurger({ id: product.id, name: product.name, price: product.price });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12, scale: 0.98 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.06 }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.07] transition-[border-color,box-shadow] duration-300 hover:border-orange-400"
      style={{
        background: "var(--surface)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
      }}
      whileHover={{
        y: -4,
        boxShadow:
          "0 12px 40px rgba(0,0,0,0.6), 0 0 20px rgba(251,191,36,0.12)",
        transition: { duration: 0.3, ease: EASE },
      }}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-900">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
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

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(8,8,9,0.85) 0%, rgba(8,8,9,0.1) 55%, transparent 100%)",
          }}
        />

        <div
          className="absolute left-2 top-2 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em]"
          style={{ background: "var(--neon)", color: "#000" }}
        >
          {categoryLabelPlural(product.category)}
        </div>

        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            setLiked((v) => !v);
          }}
          whileTap={{ scale: 0.85 }}
          className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full transition-all duration-200"
          style={{
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
          aria-label="Favoritar"
        >
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill={liked ? "var(--neon)" : "none"}
            stroke={liked ? "var(--neon)" : "rgba(255,255,255,0.6)"}
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </motion.button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <h3
          className="font-black uppercase leading-tight tracking-tight text-white"
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(1rem, 3.5vw, 1.3rem)",
          }}
        >
          {product.name}
        </h3>

        <p className="hidden flex-1 line-clamp-2 text-xs leading-relaxed text-zinc-500 sm:block">
          {product.description}
        </p>

        <div className="h-px bg-zinc-800" />

        <div className="flex items-center justify-between gap-2">
          <span
            className="font-black leading-none"
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(1.1rem, 3vw, 1.4rem)",
              color: "var(--neon)",
              textShadow: "0 0 16px rgba(251,146,60,0.3)",
            }}
          >
            R$ {product.price.toFixed(2).replace(".", ",")}
          </span>

          <motion.button
            onClick={handleAdd}
            whileTap={{ scale: 0.93 }}
            className="flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] transition-all duration-300 sm:px-4 sm:py-2 sm:text-[11px]"
            style={
              added
                ? {
                    background: "#22c55e",
                    color: "#fff",
                    boxShadow: "0 0 20px rgba(34,197,94,0.4)",
                  }
                : {
                    background: "var(--neon)",
                    color: "#000",
                    boxShadow: "0 0 16px rgba(251,146,60,0.2)",
                  }
            }
            animate={added ? { scale: [1, 1.08, 1] } : {}}
            transition={{ duration: 0.25 }}
          >
            {added ? (
              <>
                <svg
                  className="h-3 w-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path
                    d="M20 6L9 17l-5-5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="hidden sm:inline">Adicionado</span>
              </>
            ) : (
              <>
                <svg
                  className="h-3 w-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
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

type InstSectionProps = {
  products: Product[];
  mode?: "preview" | "full";
  limit?: number;
  sectionId?: string;
  compact?: boolean;
};

/* ─── seção ──────────────────────────────────────────────── */
export function InstSection({
  products,
  mode = "full",
  limit = 6,
  sectionId,
  compact = false,
}: InstSectionProps) {
  const isPreview = mode === "preview";
  const [activeCategory, setActiveCategory] = useState("todos");
  const headerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headerRef, { once: true, margin: "-80px" });

  const catalogProducts = useMemo(
    () => (isPreview ? products.slice(0, limit) : products),
    [products, isPreview, limit]
  );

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

  const categoryPills = !isPreview && (
    <div className="flex flex-wrap gap-2">
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <motion.button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            whileTap={{ scale: 0.93 }}
            className="rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-all duration-300"
            style={
              isActive
                ? {
                    background: "var(--neon)",
                    color: "#000",
                    boxShadow: "0 0 16px rgba(251,146,60,0.3)",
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
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, rgba(251,146,60,0.04) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-20">
        {/* ── header ───────────────────────────────────────── */}
        {isPreview ? (
          <div ref={headerRef} className="mb-10 md:mb-14">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: EASE }}
              >
                <span
                  className="mb-3 block text-xs font-bold uppercase tracking-[0.25em]"
                  style={{ color: "var(--neon)" }}
                >
                  Categorias
                </span>
                <h2
                  className="uppercase leading-none text-white"
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                    letterSpacing: "0.02em",
                  }}
                >
                  Explore Nosso
                  <br />
                  Catálogo
                </h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: EASE, delay: 0.12 }}
                className="max-w-sm text-sm leading-relaxed text-zinc-500 lg:text-right lg:text-base"
              >
                De iniciantes a profissionais — temos o instrumento certo para cada
                estilo, cada palco e cada estúdio.
              </motion.p>
            </div>
          </div>
        ) : compact ? (
          <div ref={headerRef} className="mb-6">
            {categoryPills}
          </div>
        ) : (
          <div ref={headerRef} className="mb-12 md:mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, ease: EASE }}
              className="mb-5 flex items-center gap-3"
            >
              <span className="block h-px w-10" style={{ background: "var(--neon)" }} />
              <span
                className="text-xs font-semibold uppercase tracking-[0.3em]"
                style={{ color: "var(--neon)" }}
              >
                Catálogo
              </span>
            </motion.div>

            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
              >
                <h2
                  className="uppercase leading-none text-white"
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: "clamp(3rem, 8vw, 6rem)",
                    letterSpacing: "0.02em",
                  }}
                >
                  Instrumentos
                  <br />
                  <span
                    style={{
                      color: "var(--neon)",
                      textShadow: "0 0 30px rgba(251,146,60,0.4)",
                    }}
                  >
                    & Equipamentos
                  </span>
                </h2>
                <p className="mt-3 max-w-sm text-sm text-zinc-500">
                  Seleção premium de instrumentos, acessórios e equipamentos de áudio
                  para todos os níveis.
                </p>
              </motion.div>

              {categoryPills}
            </div>
          </div>
        )}

        {/* ── grid ─────────────────────────────────────────── */}
        {isPreview ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {CATALOG_CATEGORIES.map((category, i) => (
              <CategoryCard key={category.slug} category={category} index={i} />
            ))}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3"
            >
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        )}

        {!isPreview && products.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-16 text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
              Catálogo em atualização. Volte em breve.
            </p>
          </div>
        )}

        {isPreview && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mt-14 flex justify-center"
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/cardapio"
                className="flex items-center gap-3 rounded-full border px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-zinc-400 transition-all duration-300 hover:border-orange-400/50 hover:text-[var(--neon)]"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(10px)",
                  borderColor: "rgba(255,255,255,0.1)",
                }}
              >
                Ver Catálogo Completo
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    d="M5 12h14M12 5l7 7-7 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

/** @deprecated Use InstSection */
export const BurgersSection = InstSection;
