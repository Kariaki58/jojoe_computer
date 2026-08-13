import { notFound } from "next/navigation";
import { ProductForm } from "@/components/dashboard/ProductForm";
import { findProduct } from "@/lib/supabase/admin-queries";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await findProduct(id);

  if (!product) notFound();

  return (
    <>
      <h1 className="type-h2 text-ink">{product.name}</h1>
      <p className="type-body mt-3 max-w-xl text-graphite">
        Editing an existing product. Changes go live as soon as you save.
      </p>

      <div className="mt-10">
        <ProductForm product={product} />
      </div>
    </>
  );
}
