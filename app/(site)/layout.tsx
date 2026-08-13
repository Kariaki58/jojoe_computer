import type { ReactNode } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartProvider } from "@/components/shop/CartProvider";
import { CartDrawer } from "@/components/shop/CartDrawer";
import { getServices } from "@/lib/supabase/queries";

/**
 * Chrome shared by every public page. The dashboard sits outside this group,
 * so it gets none of the marketing navigation or the basket.
 */
export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const services = await getServices();

  return (
    <CartProvider>
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {children}
      </main>
      <Footer services={services} />
      <CartDrawer />
    </CartProvider>
  );
}
