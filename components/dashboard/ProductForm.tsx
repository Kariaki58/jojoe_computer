"use client";

import Link from "next/link";
import { saveProduct, deleteProduct } from "@/app/actions/admin";
import { DeleteButton } from "@/components/dashboard/DeleteButton";
import { ImageUploader } from "@/components/dashboard/ImageUploader";
import { RecordForm } from "@/components/dashboard/RecordForm";
import { Field, Toggle, controlClass } from "@/components/dashboard/fields";
import type { ProductRow } from "@/lib/supabase/types";

const CATEGORIES = [
  "Laptops",
  "Desktops",
  "Components",
  "Storage",
  "Networking",
  "Accessories",
  "Printers",
  "Other",
];

const CONDITIONS = ["New", "Refurbished", "Used"];

export function ProductForm({ product }: { product?: ProductRow }) {
  const editing = Boolean(product);

  return (
    <RecordForm
      action={saveProduct}
      redirectTo={editing ? undefined : "/dashboard/products"}
      submitLabel={editing ? "Save changes" : "Add product"}
      footer={
        <>
          <Link
            href="/dashboard/products"
            className="text-[0.8125rem] text-graphite underline underline-offset-4 transition-colors hover:text-ink"
          >
            Back to products
          </Link>

          {product ? (
            <DeleteButton
              id={product.id}
              action={deleteProduct}
              label={product.name}
              redirectTo="/dashboard/products"
            />
          ) : null}
        </>
      }
    >
      {product ? <input type="hidden" name="id" value={product.id} /> : null}

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-[6px] border border-ink/[0.09] bg-paper p-6">
            <h2 className="text-[0.9375rem] font-semibold text-ink">Details</h2>

            <div className="mt-5 space-y-5">
              <Field label="Name" htmlFor="name">
                <input
                  id="name"
                  name="name"
                  defaultValue={product?.name}
                  placeholder="e.g. HP EliteBook 840 G5"
                  className={controlClass}
                />
              </Field>

              <Field
                label="Web address (slug)"
                htmlFor="slug"
                hint="Leave blank to generate it from the name."
              >
                <input
                  id="slug"
                  name="slug"
                  defaultValue={product?.slug}
                  placeholder="hp-elitebook-840-g5"
                  className={controlClass}
                />
              </Field>

              <Field
                label="Short summary"
                htmlFor="summary"
                hint="One line, shown on the product card."
              >
                <input
                  id="summary"
                  name="summary"
                  defaultValue={product?.summary ?? ""}
                  placeholder="8th gen i5, 8 GB RAM, 256 GB SSD"
                  className={controlClass}
                />
              </Field>

              <Field label="Full description" htmlFor="description">
                <textarea
                  id="description"
                  name="description"
                  rows={6}
                  defaultValue={product?.description ?? ""}
                  placeholder="Condition, what's included, warranty, anything the customer should know."
                  className={`${controlClass} resize-y`}
                />
              </Field>
            </div>
          </div>

          <div className="rounded-[6px] border border-ink/[0.09] bg-paper p-6">
            <h2 className="text-[0.9375rem] font-semibold text-ink">Photos</h2>

            <div className="mt-5 space-y-5">
              <ImageUploader
                name="image_url"
                folder="products"
                label="Main photo"
                defaultValue={product?.image_url}
              />

              <Field
                label="Extra photo URLs"
                htmlFor="gallery"
                hint="One per line. Upload the main photo above; paste additional image URLs here."
              >
                <textarea
                  id="gallery"
                  name="gallery"
                  rows={3}
                  defaultValue={product?.gallery.join("\n") ?? ""}
                  className={`${controlClass} resize-y font-mono text-[0.8125rem]`}
                />
              </Field>
            </div>
          </div>
        </div>

        {/* Side */}
        <div className="space-y-6">
          <div className="rounded-[6px] border border-ink/[0.09] bg-paper p-6">
            <h2 className="text-[0.9375rem] font-semibold text-ink">Pricing</h2>

            <div className="mt-5 space-y-5">
              <Field
                label="Price (₦)"
                htmlFor="price"
                hint="Leave blank to show “Request price”."
              >
                <input
                  id="price"
                  name="price"
                  inputMode="decimal"
                  defaultValue={product?.price ?? ""}
                  placeholder="185000"
                  className={controlClass}
                />
              </Field>

              <Field label="Condition" htmlFor="condition">
                <select
                  id="condition"
                  name="condition"
                  defaultValue={product?.condition ?? "New"}
                  className={controlClass}
                >
                  {CONDITIONS.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </div>

          <div className="rounded-[6px] border border-ink/[0.09] bg-paper p-6">
            <h2 className="text-[0.9375rem] font-semibold text-ink">
              Organisation
            </h2>

            <div className="mt-5 space-y-5">
              <Field label="Category" htmlFor="category">
                <select
                  id="category"
                  name="category"
                  defaultValue={product?.category ?? "Laptops"}
                  className={controlClass}
                >
                  {CATEGORIES.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Brand" htmlFor="brand">
                <input
                  id="brand"
                  name="brand"
                  defaultValue={product?.brand ?? ""}
                  placeholder="HP, Dell, Lenovo…"
                  className={controlClass}
                />
              </Field>

              <Field
                label="Sort order"
                htmlFor="sort_order"
                hint="Lower numbers appear first."
              >
                <input
                  id="sort_order"
                  name="sort_order"
                  inputMode="numeric"
                  defaultValue={product?.sort_order ?? 100}
                  className={controlClass}
                />
              </Field>
            </div>
          </div>

          <div className="space-y-3 rounded-[6px] border border-ink/[0.09] bg-paper p-6">
            <h2 className="text-[0.9375rem] font-semibold text-ink">
              Visibility
            </h2>

            <Toggle
              name="published"
              label="Published"
              hint="Visible in the shop."
              defaultChecked={product?.published ?? true}
            />
            <Toggle
              name="in_stock"
              label="In stock"
              hint="Uncheck to keep it listed but block ordering."
              defaultChecked={product?.in_stock ?? true}
            />
            <Toggle
              name="featured"
              label="Featured"
              hint="Shown on the homepage."
              defaultChecked={product?.featured ?? false}
            />
          </div>
        </div>
      </div>
    </RecordForm>
  );
}
