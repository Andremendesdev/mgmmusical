import { PrismaClient, type Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const categories: Prisma.CategoryCreateInput[] = [
  { name: "Clássico", slug: "classico" },
  { name: "Premium", slug: "premium" },
  { name: "Especial", slug: "especial" },
  { name: "Vegano", slug: "vegano" },
  { name: "Combo", slug: "combo" },
];

const products: Array<{
  name: string;
  description: string;
  price: number;
  categorySlug: string;
  imageUrl: string;
}> = [
  {
    name: "Violão Clássico",
    description: "Violão nylon com acabamento premium, ideal para iniciantes e intermediários.",
    price: 899.9,
    categorySlug: "classico",
    imageUrl:
      "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=600&q=85&auto=format&fit=crop",
  },
  {
    name: "Guitarra Les Paul",
    description: "Corpo em mogno, captadores humbucker e acabamento sunburst.",
    price: 2499.9,
    categorySlug: "premium",
    imageUrl:
      "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=600&q=85&auto=format&fit=crop",
  },
  {
    name: "Baixo J-Bass",
    description: "Baixo elétrico 4 cordas, escala longa e timbre versátil.",
    price: 1899.9,
    categorySlug: "especial",
    imageUrl:
      "https://images.unsplash.com/photo-1516927047705-99c4e223ea24?w=600&q=85&auto=format&fit=crop",
  },
  {
    name: "Ukulele Soprano",
    description: "Ukulele compacto em madeira laminada, leve e fácil de transportar.",
    price: 249.9,
    categorySlug: "vegano",
    imageUrl:
      "https://images.unsplash.com/photo-1511379938546-c1f69419868d?w=600&q=85&auto=format&fit=crop",
  },
  {
    name: "Combo Iniciante",
    description: "Violão clássico + capa + palhetas. Kit completo para começar.",
    price: 999.9,
    categorySlug: "combo",
    imageUrl:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=85&auto=format&fit=crop",
  },
];

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error("Defina ADMIN_EMAIL e ADMIN_PASSWORD no ambiente antes de rodar o seed.");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, password: passwordHash, name: "Admin MGM", role: "ADMIN" },
  });
  console.log(`✓ Admin garantido: ${email}`);

  // 2) Categorias
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: { name: category.name },
      create: category,
    });
  }
  console.log(`✓ ${categories.length} categorias`);

  // 3) Produtos
  const categoryBySlug = new Map(
    (await prisma.category.findMany()).map((c) => [c.slug, c.id])
  );

  for (const product of products) {
    const categoryId = categoryBySlug.get(product.categorySlug);
    if (!categoryId) continue;

    const existing = await prisma.product.findFirst({ where: { name: product.name } });
    const data = {
      name: product.name,
      description: product.description,
      price: product.price,
      imageUrl: product.imageUrl,
      active: true,
      categoryId,
    };

    if (existing) {
      await prisma.product.update({ where: { id: existing.id }, data });
    } else {
      await prisma.product.create({ data });
    }
  }
  console.log(`✓ ${products.length} produtos`);

  // 4) Remove shows de exemplo (agenda gerenciada pelo admin)
  const removed = await prisma.event.deleteMany({
    where: {
      band: { in: ["Dead Signal", "Neon Wolves", "Blackout Trio"] },
    },
  });
  if (removed.count > 0) {
    console.log(`✓ ${removed.count} shows de exemplo removidos`);
  }

  // 5) Pedido de exemplo
  const violao = await prisma.product.findFirst({ where: { name: "Violão Clássico" } });
  if (violao) {
    const hasOrders = await prisma.order.count();
    if (hasOrders === 0) {
      await prisma.order.create({
        data: {
          customerName: "Rafael Martins",
          phone: "(11) 98888-1010",
          status: "delivered",
          total: Number(violao.price) * 2,
          items: {
            create: [
              {
                productId: violao.id,
                name: violao.name,
                quantity: 2,
                price: Number(violao.price),
              },
            ],
          },
        },
      });
      console.log("✓ Pedido de exemplo criado");
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
