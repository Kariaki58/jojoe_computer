"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { submitOrder } from "@/app/actions/public";
import { useCart } from "@/components/shop/CartProvider";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/format";
import { buildOrderMessage, whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { site } from "@/data/site";

type Stage = "basket" | "details" | "sent";

export function CartDrawer() {
  const {
    lines,
    count,
    total,
    hasUnpricedItems,
    isOpen,
    close,
    setQuantity,
    remove,
    clear,
  } = useCart();

  const [stage, setStage] = useState<Stage>("basket");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentLink, setSentLink] = useState<string | null>(null);

  const reset = () => {
    setStage("basket");
    setError(null);
    setSentLink(null);
  };

  const handleClose = () => {
    close();
    // Let the drawer finish sliding out before resetting what's inside it.
    window.setTimeout(reset, 300);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!name.trim() || phone.replace(/\D/g, "").length < 7) {
      setError("Please add your name and a phone number we can reach you on.");
      return;
    }

    setPending(true);

    try {
      const result = await submitOrder({
        customerName: name,
        phone,
        note,
        items: lines.map((line) => ({
          slug: line.slug,
          quantity: line.quantity,
        })),
      });

      if (!result.ok || !result.reference) {
        setError(result.message ?? "Something went wrong. Please try again.");
        return;
      }

      // Prices come back from the server; fall back to the basket if the
      // database isn't connected yet so the message is still complete.
      const items = result.items?.length
        ? result.items
        : lines.map((line) => ({
            slug: line.slug,
            name: line.name,
            price: line.price,
            quantity: line.quantity,
          }));

      const link = whatsappLink(
        buildOrderMessage({
          reference: result.reference,
          customerName: name,
          phone,
          note,
          items,
          total: result.total ?? total,
        }),
      );

      setSentLink(link);
      setStage("sent");
      clear();
      window.open(link, "_blank", "noopener,noreferrer");
    } catch {
      setError("Something went wrong. Please try again, or call us.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={cn("fixed inset-0 z-[60]", !isOpen && "pointer-events-none")}
    >
      {/* Scrim */}
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        aria-label="Close basket"
        onClick={handleClose}
        className={cn(
          "absolute inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0",
        )}
      />

      <aside
        role="dialog"
        aria-modal={isOpen ? "true" : undefined}
        aria-label="Your basket"
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-[26rem] flex-col bg-paper shadow-[0_0_80px_rgba(8,8,10,0.35)] transition-transform duration-500 ease-out",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <header className="flex items-center justify-between border-b border-ink/[0.09] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="size-[18px] text-ink" strokeWidth={1.7} />
            <h2 className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink">
              {stage === "sent" ? "Order sent" : "Your basket"}
            </h2>
            {stage === "basket" && count > 0 ? (
              <span className="rounded-full bg-ink/[0.06] px-2 py-0.5 text-[0.75rem] tabular-nums text-graphite">
                {count}
              </span>
            ) : null}
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close basket"
            className="-mr-2 inline-flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/[0.06]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </header>

        {/* Sent */}
        {stage === "sent" ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <span className="flex size-14 items-center justify-center rounded-full bg-accent/10 text-accent">
              <ShoppingBag className="size-6" strokeWidth={1.6} />
            </span>
            <h3 className="type-h3 mt-6 text-ink">WhatsApp should be open.</h3>
            <p className="type-body mt-3 text-graphite">
              Send the message to confirm your order with {site.shortName}. If
              nothing opened, use the link below.
            </p>
            {sentLink ? (
              <a
                href={sentLink}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 text-[0.875rem] font-medium text-accent underline underline-offset-4"
              >
                Open WhatsApp
              </a>
            ) : null}
            <button
              type="button"
              onClick={handleClose}
              className="mt-8 text-[0.875rem] text-graphite underline underline-offset-4 transition-colors hover:text-ink"
            >
              Keep browsing
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="type-h3 text-ink">Your basket is empty.</p>
            <p className="type-body mt-3 text-graphite">
              Add something from the shop and it will show up here.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-7 text-[0.875rem] font-medium text-accent underline underline-offset-4"
            >
              Browse the shop
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {lines.map((line) => (
                <li
                  key={line.slug}
                  className="flex gap-4 border-b border-ink/[0.07] py-5"
                >
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-[8px] border border-ink/[0.08] bg-mist">
                    {line.image ? (
                      <Image
                        src={line.image}
                        alt=""
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    ) : null}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.9375rem] font-medium tracking-[-0.012em] text-ink">
                      {line.name}
                    </p>
                    <p className="mt-0.5 text-[0.8125rem] text-graphite">
                      {formatPrice(line.price)}
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex items-center rounded-full border border-ink/[0.12]">
                        <button
                          type="button"
                          onClick={() =>
                            setQuantity(line.slug, line.quantity - 1)
                          }
                          aria-label={`Reduce quantity of ${line.name}`}
                          className="inline-flex size-8 items-center justify-center rounded-full text-graphite transition-colors hover:text-ink"
                        >
                          <Minus className="size-[14px]" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center text-[0.8125rem] tabular-nums text-ink">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setQuantity(line.slug, line.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${line.name}`}
                          className="inline-flex size-8 items-center justify-center rounded-full text-graphite transition-colors hover:text-ink"
                        >
                          <Plus className="size-[14px]" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => remove(line.slug)}
                        aria-label={`Remove ${line.name}`}
                        className="inline-flex size-8 items-center justify-center rounded-full text-silver transition-colors hover:text-ink"
                      >
                        <Trash2 className="size-[15px]" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-ink/[0.09] px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-[0.875rem] text-graphite">
                  {hasUnpricedItems ? "Estimated total" : "Total"}
                </span>
                <span className="text-[1.125rem] font-semibold tabular-nums tracking-[-0.02em] text-ink">
                  {total > 0 ? formatPrice(total) : "To be confirmed"}
                </span>
              </div>

              {hasUnpricedItems ? (
                <p className="mt-2 text-[0.75rem] leading-relaxed text-silver">
                  Some items need a price confirmed — JoJoe will quote them on
                  WhatsApp.
                </p>
              ) : null}

              {stage === "basket" ? (
                <Button
                  type="button"
                  size="lg"
                  className="mt-5 w-full"
                  onClick={() => setStage("details")}
                >
                  Continue
                </Button>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5" noValidate>
                  <div className="space-y-3">
                    <input
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="Your name"
                      autoComplete="name"
                      aria-label="Your name"
                      className="w-full rounded-[10px] border border-ink/[0.14] px-4 py-3 text-[0.9375rem] text-ink outline-none transition-colors placeholder:text-silver focus:border-accent"
                    />
                    <input
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="Phone number"
                      autoComplete="tel"
                      inputMode="tel"
                      aria-label="Phone number"
                      className="w-full rounded-[10px] border border-ink/[0.14] px-4 py-3 text-[0.9375rem] text-ink outline-none transition-colors placeholder:text-silver focus:border-accent"
                    />
                    <textarea
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      rows={2}
                      placeholder="Anything we should know? (optional)"
                      aria-label="Order note"
                      className="w-full resize-y rounded-[10px] border border-ink/[0.14] px-4 py-3 text-[0.9375rem] text-ink outline-none transition-colors placeholder:text-silver focus:border-accent"
                    />
                  </div>

                  {error ? (
                    <p
                      role="alert"
                      className="mt-3 text-[0.8125rem] text-[#c02626]"
                    >
                      {error}
                    </p>
                  ) : null}

                  <Button
                    type="submit"
                    size="lg"
                    disabled={pending}
                    className="mt-4 w-full"
                  >
                    {pending ? "Preparing…" : "Send order on WhatsApp"}
                  </Button>

                  <p className="mt-3 text-center text-[0.75rem] text-silver">
                    Opens WhatsApp with your order ready to send.
                  </p>
                </form>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
