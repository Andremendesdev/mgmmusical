import { HeroSection } from "@/components/HeroSection";
import { InstSection } from "@/components/InstSection";
import { CtaFinal } from "@/components/CtaFinal";
import { LocalSection } from "@/components/LocalSection";
import { Preview } from "@/components/Preview";
import { Footer } from "@/components/Footer";
import { productService } from "@/server/services/product.service";
import type { Product } from "@/types";

export const dynamic = "force-dynamic";

export default async function Home() {
  let products: Product[] = [];
  try {
    products = await productService.listActive();
  } catch {
    products = [];
  }

  return (
    <main>
      <HeroSection />
      <InstSection products={products} mode="preview" sectionId="cardapio" />
      <LocalSection />
      <CtaFinal />
      <Preview />
      <Footer />
    </main>
  );
}
