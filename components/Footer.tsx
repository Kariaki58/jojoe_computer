import { mailtoHref, navItems, site, telHref } from "@/data/site";
import { services } from "@/data/services";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { Wordmark } from "@/components/ui/Logo";

const socials = [
  {
    label: "Instagram",
    href: site.socials.instagram,
    Icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: site.socials.facebook,
    Icon: FacebookIcon,
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark border-t border-white/[0.09] bg-ink">
      <div className="shell py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Wordmark tone="dark" />

            <p className="type-body mt-4 max-w-xs text-white/45">
              {site.tagline}
            </p>

            <ul className="mt-7 flex items-center gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${label}`}
                    className="flex size-10 items-center justify-center rounded-full border border-white/[0.12] text-white/60 transition-colors duration-300 hover:border-white/35 hover:text-white"
                  >
                    <Icon className="size-[17px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="type-eyebrow text-white/40">Navigate</h2>
            <ul className="mt-5 space-y-3.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[0.875rem] tracking-[-0.01em] text-white/65 transition-colors duration-300 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="type-eyebrow text-white/40">Services</h2>
            <ul className="mt-5 space-y-3.5">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-[0.875rem] tracking-[-0.01em] text-white/65 transition-colors duration-300 hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="type-eyebrow text-white/40">Contact</h2>
            <address className="mt-5 space-y-3.5 not-italic">
              <p className="text-[0.875rem] leading-relaxed text-white/65">
                {site.address.street}
                <br />
                {site.address.area}
                <br />
                {site.address.landmark}
              </p>
              <p>
                <a
                  href={telHref}
                  className="text-[0.875rem] tabular-nums tracking-[-0.01em] text-white/65 transition-colors duration-300 hover:text-white"
                >
                  {site.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={mailtoHref}
                  className="break-all text-[0.875rem] tracking-[-0.01em] text-white/65 transition-colors duration-300 hover:text-white"
                >
                  {site.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/[0.09] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.8125rem] text-white/40">
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="text-[0.8125rem] text-white/40">
            {site.address.area}, {site.address.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
