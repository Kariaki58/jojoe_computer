export interface CartLine {
  slug: string;
  name: string;
  price: number | null;
  image: string | null;
  quantity: number;
}

/**
 * The basket lives outside React, in localStorage.
 *
 * It's exposed through useSyncExternalStore rather than loaded in an effect:
 * the server and the first client render both see an empty basket (so
 * hydration matches), and the stored contents arrive on subscribe.
 */

const STORAGE_KEY = "jojoe.cart.v1";
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let hydrated = false;
const listeners = new Set<() => void>();

function parse(raw: string | null): CartLine[] {
  if (!raw) return EMPTY;

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY;

    const restored = parsed.flatMap((entry): CartLine[] => {
      if (typeof entry !== "object" || entry === null) return [];
      const line = entry as Partial<CartLine>;
      if (typeof line.slug !== "string" || typeof line.name !== "string") {
        return [];
      }
      return [
        {
          slug: line.slug,
          name: line.name,
          price: typeof line.price === "number" ? line.price : null,
          image: typeof line.image === "string" ? line.image : null,
          quantity:
            typeof line.quantity === "number" && line.quantity > 0
              ? Math.min(Math.floor(line.quantity), 99)
              : 1,
        },
      ];
    });

    return restored.length ? restored : EMPTY;
  } catch {
    return EMPTY;
  }
}

function persist() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // Private mode or quota exceeded — the basket still works for this session.
  }
}

function commit(next: CartLine[]) {
  lines = next;
  persist();
  for (const listener of listeners) listener();
}

export function subscribe(listener: () => void): () => void {
  if (!hydrated) {
    hydrated = true;
    lines = parse(window.localStorage.getItem(STORAGE_KEY));
  }

  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Stable reference between mutations — required by useSyncExternalStore. */
export function getSnapshot(): CartLine[] {
  return lines;
}

export function getServerSnapshot(): CartLine[] {
  return EMPTY;
}

export function addLine(line: Omit<CartLine, "quantity">, quantity = 1) {
  const existing = lines.find((item) => item.slug === line.slug);

  commit(
    existing
      ? lines.map((item) =>
          item.slug === line.slug
            ? { ...item, quantity: Math.min(item.quantity + quantity, 99) }
            : item,
        )
      : [...lines, { ...line, quantity: Math.min(quantity, 99) }],
  );
}

export function setLineQuantity(slug: string, quantity: number) {
  commit(
    quantity <= 0
      ? lines.filter((item) => item.slug !== slug)
      : lines.map((item) =>
          item.slug === slug
            ? { ...item, quantity: Math.min(Math.floor(quantity), 99) }
            : item,
        ),
  );
}

export function removeLine(slug: string) {
  commit(lines.filter((item) => item.slug !== slug));
}

export function clearLines() {
  commit(EMPTY);
}
