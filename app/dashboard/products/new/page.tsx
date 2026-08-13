import { ProductForm } from "@/components/dashboard/ProductForm";

export default function NewProductPage() {
  return (
    <>
      <h1 className="type-h2 text-ink">Add product</h1>
      <p className="type-body mt-3 max-w-xl text-graphite">
        Anything published here appears in the shop immediately.
      </p>

      <div className="mt-10">
        <ProductForm />
      </div>
    </>
  );
}
