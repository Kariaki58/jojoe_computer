-- ============================================================================
-- JoJoe Computer Services — 04. Seed
-- Run last. Safe to re-run: every insert is idempotent on its unique key.
--
-- This loads the same content the site falls back to when Supabase is not
-- configured, so connecting the database changes nothing visually — it just
-- makes everything editable from /dashboard.
-- ============================================================================

-- ---------------------------------------------------------------------------
-- STEP 1 — give yourself dashboard access.
-- Replace the email below with the one you will sign in with, then create that
-- account at /login (Sign up). Order does not matter.
-- ---------------------------------------------------------------------------
insert into public.admins (email, full_name)
values ('jojoecomputerservices@gmail.com', 'JoJoe Computer Services')
on conflict (email) do nothing;

-- ---------------------------------------------------------------------------
-- Services
-- ---------------------------------------------------------------------------
insert into public.services (slug, title, description, highlights, icon, sort_order)
values
  ('computer-repairs', 'Computer Repairs',
   'Laptop and desktop diagnosis, troubleshooting, hardware replacement, and repairs.',
   array['Screens & keyboards', 'Power & charging', 'Boot failures'], 'wrench', 10),
  ('software-os', 'Software & OS Installation',
   'Operating system installation, software setup, updates, drivers, and configuration.',
   array['Windows & macOS', 'Drivers & updates', 'Productivity apps'], 'monitor-cog', 20),
  ('maintenance', 'Computer Maintenance',
   'Performance optimization, system cleanup, diagnostics, and preventive maintenance.',
   array['Speed clean-up', 'Health checks', 'Preventive servicing'], 'gauge', 30),
  ('hardware-upgrades', 'Hardware Upgrades',
   'RAM, SSD, storage, battery, accessories, and other compatible upgrades.',
   array['SSD & storage', 'Memory upgrades', 'Batteries & parts'], 'memory-stick', 40),
  ('networking', 'Networking & Setup',
   'Wi-Fi, networking, device connectivity, and technology setup.',
   array['Wi-Fi coverage', 'Printers & devices', 'New workstations'], 'wifi', 50),
  ('business-it', 'Business IT Support',
   'Technology support for small businesses and professional environments.',
   array['Office setups', 'Ongoing support', 'Staff devices'], 'building', 60)
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------------
-- Products — PLACEHOLDER STOCK.
-- Replace these with real items from /dashboard/products. Prices are left NULL
-- on purpose so the site shows "Request price" rather than inventing figures.
-- ---------------------------------------------------------------------------
insert into public.products
  (slug, name, summary, description, price, category, brand, condition, in_stock, featured, sort_order)
values
  ('business-laptop', 'Business Laptop',
   'Everyday work laptop, configured and ready to use.',
   'Sample listing. Replace with a real machine: add the exact model, specification, condition and photos from the dashboard.',
   null, 'Laptops', 'Sample brand', 'New', true, true, 10),
  ('desktop-workstation', 'Desktop Workstation',
   'Complete desktop setup for office or home use.',
   'Sample listing. Replace with a real system, including monitor, keyboard and mouse details if they are included.',
   null, 'Desktops', 'Sample brand', 'New', true, true, 20),
  ('ssd-upgrade-kit', 'SSD Upgrade Kit',
   'Solid state drive plus fitting and data transfer.',
   'Sample listing. Set the capacity and price, and note whether fitting and data migration are included.',
   null, 'Storage', null, 'New', true, true, 30),
  ('laptop-memory', 'Laptop Memory (RAM)',
   'Compatible memory upgrade, fitted and tested.',
   'Sample listing. Add capacity, speed and the machines it fits.',
   null, 'Components', null, 'New', true, false, 40),
  ('wifi-router', 'Wi-Fi Router',
   'Router for home or small office coverage.',
   'Sample listing. Add the model, coverage and whether installation is included.',
   null, 'Networking', 'Sample brand', 'New', true, false, 50),
  ('laptop-charger', 'Laptop Charger',
   'Replacement power adapter.',
   'Sample listing. Add wattage, connector type and compatible models.',
   null, 'Accessories', null, 'New', true, false, 60)
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------------
-- Projects — PLACEHOLDER WORK.
-- Replace with real jobs and photos from /dashboard/projects.
-- ---------------------------------------------------------------------------
insert into public.projects
  (slug, title, summary, body, service_type, featured, sort_order)
values
  ('office-workstation-setup', 'Office Workstation Setup',
   'Sample project. A set of workstations prepared, configured and connected for a small office.',
   'Replace this write-up with the real job: what the client needed, what was done, and how it was handed over.',
   'Setup', true, 10),
  ('laptop-board-level-repair', 'Laptop Repair & Recovery',
   'Sample project. A laptop diagnosed, repaired and returned to full working order.',
   'Replace this write-up with the real fault, the diagnosis and the repair carried out.',
   'Repair', true, 20),
  ('wifi-coverage-install', 'Wi-Fi Coverage Installation',
   'Sample project. Network equipment installed and tuned for reliable coverage across a building.',
   'Replace this write-up with the real site, the coverage problem and the solution installed.',
   'Networking', true, 30)
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------------
-- Testimonials — PLACEHOLDER, NOT REAL REVIEWS.
-- is_sample = true keeps the "sample testimonials" disclaimer visible on the
-- site. Set it to false only for genuine, permission-granted feedback.
-- ---------------------------------------------------------------------------
insert into public.testimonials (quote, name, context, rating, is_sample, sort_order)
values
  ('JoJoe made the entire process simple. They diagnosed the issue quickly and explained exactly what needed to be done.',
   'Customer Name', 'Sample testimonial · Laptop repair', 5, true, 10),
  ('The upgrade was handled properly and my system feels completely different to use. Clear communication from start to finish.',
   'Customer Name', 'Sample testimonial · Hardware upgrade', 5, true, 20),
  ('They set up the computers for our office and walked our team through everything. Straightforward and professional.',
   'Customer Name', 'Sample testimonial · Business setup', 5, true, 30);
