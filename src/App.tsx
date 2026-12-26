import { createContext, useContext, useEffect, useRef, useState } from "react";
import type { AnchorHTMLAttributes, FormEvent, ReactNode } from "react";
import emailjs from "@emailjs/browser";
import {
  audienceIntro,
  audiences,
  audienceServices,
  company,
  email,
  enquiry,
  frameworkIntro,
  intersection,
  mission,
  nav,
  opening,
  photos,
  privacy,
  reasons,
  servicePath,
  services,
  stages,
  terms,
  values,
  vision,
} from "./content";

const wrap =
  "mx-auto w-full max-w-[1280px] px-5 sm:px-9 xl:px-0 xl:w-[calc(100%-128px)]";
const pad = "py-14 md:py-20 xl:py-24";
const h2 =
  "font-extrabold text-[32px] sm:text-[40px] xl:text-[46px] leading-[1.12] tracking-[-.045em]";
const h3 = "font-extrabold text-[22px] leading-[1.22] tracking-[-.025em]";
const copy = "text-[16px] leading-[1.75] text-muted";
const cta =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-[5px] px-5 py-3 text-sm font-semibold transition-colors duration-250";
const navPath = () => window.location.pathname.replace(/\/+$/, "") || "/";
const Router = createContext({ path: "/", go: (_url: string) => {} });

const marks: Record<string, ReactNode> = {
  arrow: (
    <>
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </>
  ),
  up: <path d="M12 20V4m-6 6 6-6 6 6" />,
  diagonal: <path d="M5 19 19 5M7 5h12v12" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  menu: <path d="M3 6h18M3 12h18M3 18h18" />,
  close: <path d="m5 5 14 14M19 5 5 19" />,
  check: <path d="m4 12 5 5L20 6" />,
  layers: (
    <>
      <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15 9-2 4-4 2 2-4 4-2Z" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 20v-2a6 6 0 0 1 12 0v2m1-16a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v2" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  chart: <path d="M3 3v18h18M7 15l5-5 3 3 6-7m-5 0h5v5" />,
  link: (
    <>
      <path
        d="m10 13 4-4m-6 7-2 2a3.5 3.5 0 0 1-5-5l4-4a3.5 3.5 0 0 1 5 0m4-1 2-2a3.5 3.5 0 0 1 5 5l-4 4a3.5 3.5 0 0 1-5 0"
        transform="translate(1 0)"
      />
    </>
  ),
  building: (
    <path d="M3 21h18M5 21V7l7-4v18m0-12h7v12M8 10h1m-1 4h1m-1 4h1m6-5h1m-1 4h1" />
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  phone: (
    <path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a13 13 0 0 1-7-7l2-2-2-5Z" />
  ),
};
function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      {marks[name] || marks.compass}
    </svg>
  );
}
function BrandMark({ size = 38 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      className="shrink-0"
    >
      <path
        d="M22 2.5 41.5 13.5v17L22 41.5 2.5 30.5v-17L22 2.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="M22 8.5 36 16.5 22 24.5 8 16.5 22 8.5Zm14 13L22 29.5 8 21.5m28 5L22 34.5 8 26.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function A({
  href = "/",
  onClick,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const { go } = useContext(Router);
  return (
    <a
      {...rest}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (
          !e.defaultPrevented &&
          href.startsWith("/") &&
          !e.metaKey &&
          !e.ctrlKey &&
          !e.altKey &&
          !e.shiftKey &&
          e.button === 0 &&
          !rest.target
        ) {
          e.preventDefault();
          go(href);
        }
      }}
    />
  );
}
function Logo() {
  return (
    <A
      href="/"
      aria-label="CLAY CONSULTS home"
      className="inline-flex min-h-11 w-fit items-center gap-2.5"
    >
      <span className="text-gold">
        <BrandMark />
      </span>
      <span className="flex flex-col font-heading leading-none">
        <span className="text-[24px] font-extrabold tracking-[.12em]">
          CLAY
        </span>
        <span className="mt-1 text-[12px] font-bold tracking-[.23em]">
          CONSULTS
        </span>
      </span>
    </A>
  );
}
function Button({
  href,
  children,
  variant = "navy",
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: "navy" | "outline" | "gold" | "light";
  arrow?: boolean;
}) {
  const colors = {
    navy: "bg-navy text-white hover:bg-[#2a6046]",
    outline: "border border-navy/35 text-navy hover:bg-beige",
    gold: "bg-gold text-deep hover:bg-[#dfc394]",
    light: "border border-white/55 text-white hover:bg-white/10",
  };
  return (
    <A href={href} className={`${cta} ${colors[variant]}`}>
      {children}
      {arrow && <Icon name="arrow" size={17} />}
    </A>
  );
}
function TextLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <A
      href={href}
      className={`group inline-flex min-h-11 items-center gap-2 text-sm font-bold underline decoration-transparent underline-offset-4 transition-colors hover:decoration-current ${light ? "text-gold" : "text-navy"}`}
    >
      {children}
      <span className="text-bronze transition-transform group-hover:translate-x-1">
        <Icon name="arrow" size={17} />
      </span>
    </A>
  );
}
function Label({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-[12px] font-bold uppercase tracking-[.16em] ${light ? "text-gold" : "text-bronze"}`}
    >
      <span aria-hidden="true" className="h-px w-7 shrink-0 bg-gold" />
      {children}
    </p>
  );
}
function Heading({
  label,
  title,
  desc,
  light = false,
}: {
  label: string;
  title: string;
  desc?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-3xl">
      <Label light={light}>{label}</Label>
      <h2 className={`${h2} mt-4 ${light ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {desc && (
        <p
          className={`mt-4 max-w-[660px] ${copy} ${light ? "text-[#e6efe9]" : ""}`}
        >
          {desc}
        </p>
      )}
    </div>
  );
}
function Photo({
  index,
  className = "",
  eager = false,
}: {
  index?: number;
  className?: string;
  eager?: boolean;
}) {
  const [broken, setBroken] = useState(false);
  const alt =
    index === undefined
      ? "Three Nigerian business professionals reviewing strategy together in a contemporary Lagos office"
      : photos[index];
  return (
    <div
      className={`group relative isolate overflow-hidden bg-[#e6ebe4] text-navy ${className}`}
    >
      {broken ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full min-h-40 flex-col items-center justify-center gap-3 p-6 text-center text-sm"
        >
          <BrandMark size={48} />
          <span>{alt}</span>
        </div>
      ) : (
        <img
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
          src={
            index === undefined
              ? "/clay/hero.webp"
              : `/clay/service-${index + 1}.webp`
          }
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
          onError={() => setBroken(true)}
        />
      )}
    </div>
  );
}
function Header() {
  const { path } = useContext(Router);
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const dropdown = useRef<HTMLDivElement>(null);
  const dropButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      if (!dropdown.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  // Header is no longer remounted on navigation (no key={path}), so close menus explicitly when the route changes.
  useEffect(() => {
    setOpen(false);
    panel.current?.close();
  }, [path]);
  const active = (url: string) =>
    path === url || (url === "/services" && path.startsWith("/services/"));
  const navClass = (url: string) =>
    `relative flex min-h-11 items-center gap-1.5 whitespace-nowrap text-sm font-semibold transition-colors hover:text-bronze ${active(url) ? "text-navy after:absolute after:inset-x-0 after:bottom-1 after:h-[2px] after:bg-gold" : "text-muted"}`;
  const closePanel = () => panel.current?.close();
  const dismiss = () => {
    closePanel();
    menuButton.current?.focus();
  };
  return (
    <header className="sticky top-0 z-40 border-b border-beige bg-ivory text-navy">
      <div
        className={`${wrap} flex h-[72px] items-center justify-between gap-6 lg:h-[81px]`}
      >
        <Logo />
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-[clamp(15px,2.3vw,34px)] lg:flex"
        >
          {nav.map(([label, url]) =>
            url === "/services" ? (
              <div
                key={url}
                ref={dropdown}
                className="relative"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node))
                    setOpen(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Escape" && open) {
                    setOpen(false);
                    dropButton.current?.focus();
                  }
                }}
              >
                <button
                  type="button"
                  ref={dropButton}
                  aria-expanded={open}
                  aria-controls="service-links"
                  className={navClass(url)}
                  onClick={() => setOpen(!open)}
                >
                  {label}
                  <Icon name="chevron" size={15} />
                </button>
                <div
                  id="service-links"
                  hidden={!open}
                  className="absolute top-full left-[-18px] w-[315px] rounded-[5px] border border-beige bg-white p-2 shadow-[0_12px_36px_#1f4a351a]"
                >
                  <A
                    href="/services"
                    aria-current={path === "/services" ? "page" : undefined}
                    className="flex min-h-11 items-center justify-between rounded-sm px-3 text-sm font-bold hover:bg-ivory"
                    onClick={() => setOpen(false)}
                  >
                    Services Overview
                    <Icon name="arrow" size={16} />
                  </A>
                  {services.map((s) => (
                    <A
                      key={s.slug}
                      href={servicePath(s.slug)}
                      aria-current={
                        path === servicePath(s.slug) ? "page" : undefined
                      }
                      onClick={() => setOpen(false)}
                      className="flex min-h-11 items-center rounded-sm px-3 py-2 text-sm hover:bg-ivory"
                    >
                      {s.name}
                    </A>
                  ))}
                </div>
              </div>
            ) : (
              <A
                key={url}
                href={url}
                className={navClass(url)}
                aria-current={path === url ? "page" : undefined}
              >
                {label}
              </A>
            ),
          )}
        </nav>
        <div className="hidden lg:block">
          <Button href="/contact" variant="gold">
            LET&apos;S TALK
          </Button>
        </div>
        <button
          ref={menuButton}
          type="button"
          aria-label="Open navigation"
          aria-haspopup="dialog"
          className="grid size-11 place-items-center rounded border border-beige lg:hidden"
          onClick={() => panel.current?.showModal()}
        >
          <Icon name="menu" />
        </button>
      </div>
      <dialog
        ref={panel}
        aria-labelledby="mobile-nav-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dismiss();
        }}
        className="[&:not([open])]:hidden fixed inset-y-0 left-auto right-0 h-dvh max-h-none w-[min(90vw,380px)] max-w-none bg-ivory p-0 text-navy backdrop:bg-deep/55 open:animate-drawer"
      >
        <div className="min-h-full p-5">
          <div className="mb-5 flex items-center justify-between border-b border-beige pb-3">
            <h2 id="mobile-nav-title" className="text-lg font-extrabold">
              Navigation
            </h2>
            <button
              aria-label="Close navigation"
              className="grid size-11 place-items-center"
              onClick={dismiss}
            >
              <Icon name="close" />
            </button>
          </div>
          <nav aria-label="Mobile navigation">
            {nav.map(([label, url]) => (
              <div key={url}>
                <A
                  href={url}
                  onClick={closePanel}
                  aria-current={path === url ? "page" : undefined}
                  className={`flex min-h-11 items-center border-b border-beige px-2 py-2 font-semibold ${active(url) ? "text-bronze" : ""}`}
                >
                  {label}
                </A>
                {url === "/services" && (
                  <div className="pl-4">
                    {services.map((s) => (
                      <A
                        href={servicePath(s.slug)}
                        key={s.slug}
                        onClick={closePanel}
                        aria-current={
                          path === servicePath(s.slug) ? "page" : undefined
                        }
                        className="flex min-h-11 items-center px-2 py-2 text-sm text-muted hover:text-bronze"
                      >
                        {s.name}
                      </A>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <A
            href="/contact"
            onClick={closePanel}
            className={`${cta} mt-5 w-full bg-gold text-navy`}
          >
            LET&apos;S TALK <Icon name="arrow" size={17} />
          </A>
        </div>
      </dialog>
    </header>
  );
}
const contacts = [
  [email, `mailto:${email}`, "mail"],
  ["08068529259", "tel:+2348068529259", "phone"],
  ["09161493016", "tel:+2349161493016", "phone"],
  [
    "Instagram: @clayconsults",
    "https://www.instagram.com/clayconsults/",
    "link",
  ],
  [
    "LinkedIn: CLAY CONSULTS",
    "https://www.linkedin.com/search/results/companies/?keywords=CLAY%20CONSULTS",
    "link",
  ],
];
function ContactLinks({ icons = false }: { icons?: boolean }) {
  return (
    <ul>
      {contacts.map(([label, url, icon]) => (
        <li key={url}>
          <a
            href={url}
            className="inline-flex min-h-11 items-center gap-3 break-all text-sm underline decoration-transparent underline-offset-4 hover:decoration-current"
          >
            {icons && (
              <span className="text-bronze">
                <Icon name={icon} />
              </span>
            )}
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
function Footer() {
  return (
    <footer className="bg-deep text-white">
      <div
        className={`${wrap} grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-[1.2fr_.85fr_1.15fr_1fr]`}
      >
        <div>
          <Logo />
          <p className="mt-5 font-heading text-lg font-bold text-gold">
            Beyond Ideas. Into Impact.
          </p>
          <p className="mt-2 max-w-65 text-sm leading-6 text-[#dfeae3]">
            Business consulting and professional services for organisations
            ready to turn ideas into action.
          </p>
        </div>
        <div>
          <h2 className="mb-2 font-bold">Quick Links</h2>
          {[
            ...nav.filter(([, url]) => url !== "/services"),
            ["Why Choose CLAY CONSULTS", "/why-choose-us"],
          ].map(([label, url]) => (
            <A
              key={url}
              href={url}
              className="flex min-h-11 items-center text-sm text-[#dfeae3] hover:text-gold"
            >
              {label}
            </A>
          ))}
        </div>
        <div>
          <h2 className="mb-2 font-bold">Our Services</h2>
          {services.map((s) => (
            <A
              key={s.slug}
              href={servicePath(s.slug)}
              className="flex min-h-11 items-center py-2 text-sm text-[#dfeae3] hover:text-gold"
            >
              {s.name}
            </A>
          ))}
        </div>
        <div>
          <h2 className="mb-2 font-bold">Contact</h2>
          <div className="text-[#dfeae3]">
            <ContactLinks />
          </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div
          className={`${wrap} flex flex-wrap items-center justify-between gap-x-6 py-3 text-sm text-[#dfeae3]`}
        >
          <p>
            © {new Date().getFullYear()} CLAY CONSULTS. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5">
            <A
              href="/privacy-policy"
              className="flex min-h-11 items-center hover:text-gold"
            >
              Privacy Policy
            </A>
            <A
              href="/terms-and-conditions"
              className="flex min-h-11 items-center hover:text-gold"
            >
              Terms and Conditions
            </A>
          </div>
        </div>
      </div>
    </footer>
  );
}
function FinalCTA({ service }: { service?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-65 -z-10 hidden text-gold/20 md:block"
      >
        <BrandMark size={640} />
      </div>
      <div className={`${wrap} ${pad}`}>
        <Heading
          label="LET'S TALK"
          title="Let's Build Something Meaningful."
          light
        />
        <p className="mt-5 max-w-[710px] text-base leading-7 text-[#e6efe9]">
          Every business has potential. Sometimes, what it needs is the right
          strategy, the right people, the right support and the right partner to
          move forward.
        </p>
        <p className="mt-3 max-w-[710px] text-base leading-7 text-[#e6efe9]">
          {enquiry}
        </p>
        <div className="mt-7 grid gap-3 sm:flex">
          <Button
            href={
              service
                ? `/contact?service=${encodeURIComponent(service)}`
                : "/contact"
            }
            variant="gold"
          >
            Start a Conversation
          </Button>
          <Button href="/services" variant="light" arrow={false}>
            Explore Our Services
          </Button>
        </div>
      </div>
    </section>
  );
}
function Intro({ about = false }: { about?: boolean }) {
  return (
    <section
      className={`${wrap} ${pad} grid items-center gap-9 md:grid-cols-2 xl:gap-[96px]`}
    >
      <div>
        <Heading
          label="Who we are"
          title="Turning Business Ideas into Measurable Results."
        />
        <div className={`mt-6 space-y-4 ${copy}`}>
          <p>{opening}</p>
          <p>{company}</p>
          <p>{intersection}</p>
          <p>Our approach is practical, collaborative and results-oriented.</p>
        </div>
        {!about && (
          <div className="mt-4">
            <TextLink href="/about">More About Us</TextLink>
          </div>
        )}
      </div>
      <div className="relative pb-3 sm:pr-3">
        <span
          aria-hidden="true"
          className="absolute right-0 bottom-0 h-26 w-26 border-r border-b border-gold"
        />
        <Photo index={0} className="aspect-[1.35] rounded-[5px]" />
      </div>
    </section>
  );
}
function ServiceCards({ exclude }: { exclude?: number }) {
  return (
    <div
      className={`mt-9 grid gap-5 md:grid-cols-2 ${exclude === undefined ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}
    >
      {services.map((s, i) =>
        i === exclude ? null : (
          <article
            key={s.slug}
            className="flex flex-col overflow-hidden rounded-[5px] border border-beige bg-white transition-[border-color,box-shadow] duration-250 hover:border-gold hover:shadow-lg"
          >
            <Photo index={i} className="aspect-[1.85]" />
            <div className="flex flex-1 flex-col p-5">
              <p className="mb-2 text-[12px] font-bold tracking-widest text-bronze">
                0{i + 1} / SERVICES
              </p>
              <h3 className={`${h3} text-navy`}>{s.name}</h3>
              <p className="mt-3 text-sm font-semibold leading-6 text-bronze">
                {s.tagline}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">{s.summary}</p>
              {exclude === undefined && (
                <ul className="my-4 space-y-2 border-t border-beige pt-4">
                  {s.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex gap-2 text-sm leading-5 text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-gold"
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-auto pt-2">
                <TextLink href={servicePath(s.slug)}>
                  Explore Service<span className="sr-only">: {s.name}</span>
                </TextLink>
              </div>
            </div>
          </article>
        ),
      )}
    </div>
  );
}
function Framework({ detail = false }: { detail?: boolean }) {
  return (
    <section className="bg-navy text-white">
      <div className={`${wrap} ${pad}`}>
        <Heading
          label="Our philosophy"
          title="The CLAY Framework."
          desc={frameworkIntro}
          light
        />
        <ol className="relative mt-9 grid gap-3 border-l border-gold/70 pl-4 sm:grid-cols-2 sm:border-0 sm:pl-0 lg:grid-cols-4">
          {stages.map(([letter, name, tag, text, lead], i) => (
            <li
              key={letter}
              className={`relative rounded-[5px] border p-6 transition-colors duration-250 ${i % 2 ? "border-ivory bg-ivory text-navy hover:bg-[#eef1ec]" : "border-[#5f8a74] bg-[#2a5a43] text-white hover:bg-[#346b50]"}`}
            >
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[21px] size-2.5 rounded-full bg-gold sm:hidden"
              />
              <div className="flex items-start justify-between gap-3">
                <span
                  aria-hidden="true"
                  className={`font-heading text-[68px] leading-none font-extrabold ${i % 2 ? "text-bronze" : "text-gold"}`}
                >
                  {letter}
                </span>
                <span className="text-[12px] font-bold tracking-widest">
                  0{i + 1} / 04
                </span>
              </div>
              <h3 className={`${h3} mt-3`}>{name}</h3>
              <p className="mt-2 text-sm font-bold">{tag}</p>
              <p
                className={`mt-3 text-sm leading-6 ${i % 2 ? "text-muted" : "text-[#e6efe9]"}`}
              >
                {detail && lead ? `${lead} ` : ""}
                {text}
              </p>
            </li>
          ))}
        </ol>
        {!detail && (
          <div className="mt-8">
            <Button href="/our-approach" variant="gold">
              Discover Our Approach
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
const audienceIcons = ["compass", "chart", "building", "layers", "users"];
const reasonIcons = ["layers", "compass", "users", "chart", "target", "link"];
function AudienceCards() {
  return (
    <section className={`${wrap} ${pad}`}>
      <Heading
        label="Who we serve"
        title="Supporting Businesses at Every Stage of Growth."
        desc={audienceIntro}
      />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {audiences.map(([title, text], i) => (
          <article
            key={title}
            className={`rounded-[5px] border border-beige bg-white p-6 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}
          >
            <span className="mb-4 inline-flex rounded bg-ivory p-2 text-bronze">
              <Icon name={audienceIcons[i]} size={23} />
            </span>
            <h3 className={`${h3} text-navy`}>{title}</h3>
            <p className={`mt-3 ${copy}`}>{text}</p>
          </article>
        ))}
      </div>
      <div className="mt-6">
        <TextLink href="/who-we-serve">Who We Work With</TextLink>
      </div>
    </section>
  );
}
function Reasons({ detail = false }: { detail?: boolean }) {
  return (
    <section className="bg-white">
      <div
        className={`${wrap} ${pad} ${detail ? "" : "grid gap-9 lg:grid-cols-[.85fr_1.4fr] lg:gap-17"}`}
      >
        <div>
          <Heading
            label={detail ? "The difference" : "Why CLAY CONSULTS"}
            title={
              detail ? "What You Can Expect." : "Why Work With CLAY CONSULTS?"
            }
            desc={
              detail
                ? undefined
                : "We combine strategic thinking with practical execution to deliver solutions that address real business needs."
            }
          />
          {!detail && (
            <div className="mt-5">
              <TextLink href="/why-choose-us">
                Why Choose CLAY CONSULTS
              </TextLink>
            </div>
          )}
        </div>
        <div
          className={`grid gap-x-6 gap-y-5 sm:grid-cols-2 ${detail ? "mt-9" : ""}`}
        >
          {reasons.map(([title, text], i) => (
            <article
              key={title}
              className={`border-t border-beige pt-4 ${detail ? "rounded-[5px] border bg-ivory p-6" : ""}`}
            >
              <span className="mb-3 block text-bronze">
                <Icon name={reasonIcons[i]} size={24} />
              </span>
              <h3 className={`${h3} text-navy`}>{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Drives() {
  return (
    <section className={`${wrap} ${pad}`}>
      <Heading label="Vision, mission & values" title="What Drives Us." />
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {[
          ["Our Vision", vision],
          ["Our Mission", mission],
        ].map(([title, text], i) => (
          <article
            key={title}
            className="rounded-[5px] border-l-2 border-gold bg-white p-6 sm:p-8"
          >
            <span className="mb-4 block text-bronze">
              <Icon name={i ? "target" : "compass"} size={25} />
            </span>
            <h3 className={`${h3} text-navy`}>{title}</h3>
            <p className={`mt-3 ${copy}`}>{text}</p>
          </article>
        ))}
      </div>
      <h3 className={`${h3} mt-9 text-navy`}>Our Core Values</h3>
      <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {values.map((v, i) => (
          <li
            className="flex items-center gap-2 rounded-[5px] border border-beige p-3 text-sm font-semibold text-navy"
            key={v}
          >
            <span className="text-bronze">
              <Icon name={reasonIcons[(i + 3) % 6]} size={18} />
            </span>
            {v}
          </li>
        ))}
      </ul>
    </section>
  );
}
function Home() {
  return (
    <>
      <section
        className={`${wrap} grid items-center gap-10 pt-10 pb-14 sm:pt-13 sm:pb-17 md:grid-cols-[.94fr_1.06fr] md:gap-7 lg:min-h-[616px] lg:gap-12 xl:gap-16`}
      >
        <div className="motion-safe:animate-arrive">
          <Label>Business Consulting &amp; Professional Services</Label>
          <h1 className="mt-6 font-heading text-[clamp(40px,5.3vw,76px)] leading-[1.02] font-extrabold tracking-[-.06em] text-navy">
            Beyond Ideas.
            <br />
            <span className="text-bronze">Into Impact.</span>
          </h1>
          <p className="mt-6 max-w-[470px] text-[16px] leading-[1.72] text-muted lg:text-[18px]">
            We help businesses and organisations transform ideas into actionable
            strategies, strengthen operations, develop people and achieve
            sustainable growth through practical business solutions.
          </p>
          <div className="mt-8 grid gap-3 sm:flex md:flex-wrap">
            <Button href="/services">Explore Our Services</Button>
            <Button href="/contact" variant="outline" arrow={false}>
              Let&apos;s Work Together
            </Button>
          </div>
        </div>
        <div className="relative mt-2 mr-2 motion-safe:animate-arrive sm:mr-3">
          <span
            aria-hidden="true"
            className="absolute right-[-9px] top-[-9px] h-33 w-33 border-r border-t border-gold sm:right-[-13px] sm:top-[-13px]"
          />
          <Photo
            eager
            className="aspect-[1.32] min-h-[270px] rounded-[5px] md:aspect-[1.16] lg:aspect-[1.25]"
          />
          <div className="absolute bottom-0 left-0 flex items-center gap-3 rounded-bl-[5px] rounded-tr-[5px] bg-navy px-4 py-3 text-white sm:px-5 sm:py-[15px]">
            <span className="text-gold">
              <BrandMark size={26} />
            </span>
            <div className="border-l border-white/30 pl-3 text-[12px] font-semibold tracking-[.1em] uppercase">
              Strategy into action
            </div>
          </div>
        </div>
      </section>
      <div className="border-t border-beige bg-white">
        <Intro />
      </div>
      <section className={`${wrap} ${pad}`}>
        <Heading
          label="What we do"
          title="Integrated Solutions for Business Growth."
          desc="We provide complementary professional services that help organisations identify opportunities, strengthen operations, develop their workforce, improve their market presence and achieve their business objectives."
        />
        <ServiceCards />
      </section>
      <Framework />
      <AudienceCards />
      <Reasons />
      <Drives />
      <FinalCTA />
    </>
  );
}

function PageHero({
  title,
  label,
  crumb = title,
  subtitle,
  desc,
  servicePhoto,
}: {
  title: string;
  label: string;
  crumb?: string;
  subtitle?: string;
  desc?: string;
  servicePhoto?: number;
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-beige bg-ivory text-navy">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-58 -z-10 hidden text-gold/25 lg:block"
      >
        <BrandMark size={540} />
      </div>
      <div className={`${wrap} pb-12 md:pb-18`}>
        <nav
          aria-label="Breadcrumb"
          className="flex min-h-14 flex-wrap items-center gap-x-2 text-sm text-muted"
        >
          <A
            href="/"
            className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
          >
            Home
          </A>
          <span aria-hidden="true">/</span>
          {servicePhoto !== undefined && (
            <>
              <A
                href="/services"
                className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
              >
                Services
              </A>
              <span aria-hidden="true">/</span>
            </>
          )}
          <span aria-current="page" className="font-semibold text-navy">
            {crumb}
          </span>
        </nav>
        <div
          className={`grid gap-8 pt-5 sm:pt-8 ${servicePhoto === undefined ? "" : "items-center lg:grid-cols-[1.1fr_.9fr] lg:gap-14"}`}
        >
          <div className="motion-safe:animate-arrive">
            <Label>{label}</Label>
            <h1 className="mt-4 max-w-[910px] font-heading text-[clamp(38px,5vw,64px)] leading-[1.06] font-extrabold tracking-[-.055em]">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 max-w-[760px] font-heading text-[clamp(21px,2.4vw,29px)] leading-tight font-bold text-bronze">
                {subtitle}
              </p>
            )}
            {desc && <p className={`mt-4 max-w-[720px] ${copy}`}>{desc}</p>}
          </div>
          {servicePhoto !== undefined && (
            <Photo
              key={servicePhoto}
              index={servicePhoto}
              className="aspect-[1.55] rounded-[5px]"
              eager
            />
          )}
        </div>
      </div>
    </section>
  );
}
function About() {
  return (
    <>
      <PageHero
        title="About CLAY CONSULTS"
        label="About us"
        subtitle="Beyond Ideas. Into Impact."
      />
      <div className="bg-white">
        <Intro about />
      </div>
      <Framework />
      <Drives />
      <section className="border-t border-beige bg-white">
        <div className={`${wrap} ${pad}`}>
          <Heading
            label="Our commitment"
            title="What You Can Expect From Us."
            desc="We work alongside our clients to understand their objectives, turn priorities into practical actions and keep the focus on measurable progress."
          />
          <div className="mt-4">
            <TextLink href="/why-choose-us">Why Choose CLAY CONSULTS</TextLink>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
function ServicesOverview() {
  return (
    <>
      <PageHero
        title="Our Services"
        label="What we do"
        subtitle="Practical Business Solutions. Meaningful Organisational Impact."
        desc="We provide integrated professional services designed to help businesses grow, organisations perform and people achieve their potential."
      />
      <div className={`${wrap} divide-y divide-beige`}>
        {services.map((s, i) => (
          <section
            key={s.slug}
            className={`${pad} grid items-center gap-8 md:grid-cols-2 lg:gap-18`}
          >
            <Photo
              index={i}
              className={`aspect-[1.4] rounded-[5px] ${i % 2 ? "md:order-last" : ""}`}
            />
            <div>
              <Heading label={`Service / 0${i + 1}`} title={s.name} />
              <p className="mt-3 font-heading text-lg font-bold text-bronze">
                {s.tagline}
              </p>
              <p className={`mt-3 ${copy}`}>{s.summary}</p>
              <ul className="my-5 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                {s.highlights.map((t) => (
                  <li
                    key={t}
                    className="flex gap-2 text-sm leading-6 text-muted"
                  >
                    <span className="mt-1 text-bronze">
                      <Icon name="check" size={17} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <Button href={servicePath(s.slug)}>
                Explore Service<span className="sr-only">: {s.name}</span>
              </Button>
            </div>
          </section>
        ))}
      </div>
      <FinalCTA />
    </>
  );
}
function ServiceDetail({ index }: { index: number }) {
  const s = services[index];
  return (
    <>
      <PageHero
        title={s.name}
        label={`Our services / 0${index + 1}`}
        subtitle={s.tagline}
        servicePhoto={index}
      />
      <section className="bg-white">
        <div className={`${wrap} ${pad}`}>
          <Heading label="Introduction" title="How We Support You." />
          <div className={`mt-5 max-w-3xl space-y-4 ${copy}`}>
            <p>{s.intro}</p>
            <p>{s.summary}</p>
          </div>
          <div className="mt-6">
            <Button href={`/contact?service=${encodeURIComponent(s.slug)}`}>
              Discuss Your Needs
            </Button>
          </div>
        </div>
      </section>
      <section className={`${wrap} ${pad}`}>
        <Heading label="Our capabilities" title="What We Offer." />
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {s.offers.map((o, i) => (
            <li
              key={o}
              className="flex items-start gap-4 rounded-[5px] border border-beige bg-white p-5"
            >
              <span
                aria-hidden="true"
                className="font-heading text-sm font-extrabold text-bronze"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-heading text-lg leading-snug font-bold text-navy">
                {o}
              </span>
            </li>
          ))}
        </ol>
      </section>
      {s.steps.length > 0 && (
        <section className="bg-navy text-white">
          <div className={`${wrap} ${pad}`}>
            <Heading
              label="From strategy to execution"
              title={s.visual!}
              light
            />
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {s.steps.map(([title, text], i) => (
                <li
                  className="rounded-[5px] border border-[#5f8a74] bg-[#2a5a43] p-5"
                  key={title}
                >
                  <p className="text-sm font-semibold text-gold">
                    0{i + 1} / 04
                  </p>
                  <h3 className={`${h3} mt-4`}>{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#e6efe9]">
                    {text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
      <section className="border-y border-beige bg-white">
        <div className={`${wrap} ${pad} grid gap-5 md:grid-cols-2`}>
          {[
            ["Who We Serve", s.audience],
            ["Our Promise", s.promise],
          ].map(([title, text]) => (
            <article
              key={title}
              className="rounded-[5px] border-l-2 border-gold bg-ivory p-6 sm:p-8"
            >
              <h2 className={`${h3} text-navy`}>{title}</h2>
              <p className={`mt-3 ${copy}`}>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className={`${wrap} ${pad}`}>
        <Heading label="Explore more" title="Related Services." />
        <ServiceCards exclude={index} />
      </section>
      <FinalCTA service={s.slug} />
    </>
  );
}
function Approach() {
  const blocks = [
    [
      "How We Collaborate",
      "We start by listening. Together, we identify the priorities that matter, agree on what needs to happen and stay connected as the work progresses.",
    ],
    [
      "Our Practical and Results-Oriented Approach",
      "We turn plans into steps that teams can carry out. We agree on signs of progress early and use what we learn to refine the work.",
    ],
    [
      "Why Our Framework Matters",
      "The framework connects decisions, resources and execution to the results your organisation is working toward. It gives everyone a shared direction.",
    ],
  ];
  return (
    <>
      <PageHero
        title="Our Approach"
        label="The CLAY Framework"
        subtitle="A Clearer Path from Ideas to Impact."
        desc={frameworkIntro}
      />
      <Framework detail />
      <section className={`${wrap} ${pad}`}>
        <Heading
          label="Working together"
          title="What the Framework Means for You."
        />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {blocks.map(([title, text], i) => (
            <article
              className="rounded-[5px] border border-beige bg-white p-6"
              key={title}
            >
              <span className="mb-4 inline-block text-bronze">
                <Icon name={["users", "compass", "target"][i]} size={27} />
              </span>
              <h3 className={`${h3} text-navy`}>{title}</h3>
              <p className={`mt-3 ${copy}`}>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
function AudiencePage() {
  return (
    <>
      <PageHero
        title="Who We Work With"
        label="Who we serve"
        subtitle="Supporting Businesses at Every Stage of Growth."
        desc={audienceIntro}
      />
      <div className={`${wrap} divide-y divide-beige`}>
        {audiences.map(([title, text], i) => (
          <section
            key={title}
            className={`${pad} grid items-center gap-8 md:grid-cols-2 lg:gap-18`}
          >
            <Photo
              index={i === 2 ? undefined : [0, 1, 0, 2, 3][i]}
              className={`aspect-[1.45] rounded-[5px] ${i % 2 ? "md:order-last" : ""}`}
            />
            <div>
              <Heading
                label={`Who we serve / 0${i + 1}`}
                title={title}
                desc={text}
              />
              <div className="mt-3 flex flex-col items-start">
                {audienceServices[i].map((n) => (
                  <TextLink key={n} href={servicePath(services[n].slug)}>
                    {services[n].name}
                  </TextLink>
                ))}
              </div>
              <div className="mt-4">
                <Button href="/contact" variant="outline">
                  Send an Enquiry
                </Button>
              </div>
            </div>
          </section>
        ))}
      </div>
      <FinalCTA />
    </>
  );
}
const contactFields = [
  {
    name: "fullName",
    label: "Full Name",
    autoComplete: "name",
    placeholder: "e.g. Ada Okafor",
  },
  {
    name: "email",
    label: "Email Address",
    autoComplete: "email",
    type: "email",
    placeholder: "you@example.com",
  },
  {
    name: "phone",
    label: "Phone Number",
    autoComplete: "tel",
    type: "tel",
    placeholder: "e.g. +234 800 000 0000",
  },
  {
    name: "organisation",
    label: "Organisation/Company",
    autoComplete: "organization",
    placeholder: "Your organisation name",
  },
  {
    name: "service",
    label: "Service Required",
    placeholder: "Select a service",
  },
  {
    name: "subject",
    label: "Subject",
    placeholder: "What would you like to discuss?",
  },
  {
    name: "message",
    label: "Message",
    placeholder: "Tell us a little about your goals and how we can help.",
  },
];
const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID as string,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string,
};
function ContactForm() {
  const requested = new URLSearchParams(location.search).get("service");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "loading" | "ready" | "failure">(
    "idle",
  );
  const form = useRef<HTMLFormElement>(null);
  const status = useRef<HTMLDivElement>(null);
  const fieldCss =
    "min-h-12 w-full rounded-[5px] border bg-ivory px-3 py-2 text-sm text-navy placeholder:text-muted focus:border-bronze";
  function clear(name: string) {
    if (errors[name])
      setErrors((previous) => {
        const next = { ...previous };
        delete next[name];
        return next;
      });
    if (state !== "idle") setState("idle");
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const value = (k: string) => String(values.get(k) || "").trim();
    const next: Record<string, string> = {};
    for (const { name, label } of contactFields)
      if (!value(name))
        next[name] =
          name === "service"
            ? "Select a service."
            : `Enter your ${label.toLowerCase()}.`;
    if (value("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email")))
      next.email = "Enter a valid email address.";
    if (
      value("phone") &&
      (value("phone").replace(/\D/g, "").length < 7 ||
        !/^\+?[\d\s().-]+$/.test(value("phone")))
    )
      next.phone = "Enter a valid telephone number.";
    if (!value("consent"))
      next.consent = "Confirm that you have read the privacy notice.";
    setErrors(next);
    if (Object.keys(next).length) {
      form.current
        ?.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)
        ?.focus();
      return;
    }
    if (value("website")) {
      setState("ready");
      return;
    }
    setState("loading");
    const service =
      services.find((s) => s.slug === value("service"))?.name ||
      "General Enquiry";
    emailjs
      .send(
        emailConfig.serviceId,
        emailConfig.templateId,
        {
          name: value("fullName"),
          email: value("email"),
          phone: value("phone"),
          organisation: value("organisation"),
          service,
          subject: value("subject"),
          message: value("message"),
        },
        { publicKey: emailConfig.publicKey },
      )
      .then(() => {
        form.current?.reset();
        setState("ready");
      })
      .catch(() => setState("failure"));
  }
  useEffect(() => {
    if (state === "ready" || state === "failure") status.current?.focus();
  }, [state]);
  return (
    <form
      ref={form}
      noValidate
      onSubmit={submit}
      aria-busy={state === "loading"}
      className="rounded-[5px] border border-beige bg-white p-5 sm:p-8"
    >
      <h2 className={`${h2} text-navy`}>Send an Enquiry.</h2>
      <p className="mt-3 text-sm leading-6 text-muted">
        All fields are required. Your enquiry is sent directly to our team.
      </p>
      <fieldset
        disabled={state === "loading"}
        className="mt-6 grid min-w-0 gap-4 sm:grid-cols-2"
      >
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] size-0 opacity-0"
        />
        {contactFields.map(
          ({ name, label, autoComplete, type, placeholder }) => {
            const props = {
              id: name,
              name,
              required: true,
              "aria-invalid": !!errors[name],
              "aria-describedby": errors[name] ? `${name}-error` : undefined,
              className: `${fieldCss} ${errors[name] ? "border-[#9d2d2d]" : "border-[#a7b0a8]"}`,
              onChange: () => clear(name),
            };
            return (
              <div
                key={name}
                className={name === "message" ? "sm:col-span-2" : ""}
              >
                <label
                  htmlFor={name}
                  className="mb-2 block text-sm font-semibold text-navy"
                >
                  {label}
                </label>
                {name === "message" ? (
                  <textarea
                    {...props}
                    rows={5}
                    maxLength={2500}
                    placeholder={placeholder}
                  />
                ) : name === "service" ? (
                  <select
                    {...props}
                    defaultValue={
                      services.some((s) => s.slug === requested)
                        ? requested!
                        : ""
                    }
                  >
                    <option value="" disabled>
                      {placeholder}
                    </option>
                    {services.map((s) => (
                      <option value={s.slug} key={s.slug}>
                        {s.name}
                      </option>
                    ))}
                    <option value="general">General Enquiry</option>
                  </select>
                ) : (
                  <input
                    {...props}
                    type={type || "text"}
                    autoComplete={autoComplete}
                    placeholder={placeholder}
                    maxLength={name === "phone" ? 35 : 160}
                  />
                )}
                {errors[name] && (
                  <p
                    id={`${name}-error`}
                    className="mt-1 text-sm text-[#9d2d2d]"
                  >
                    {errors[name]}
                  </p>
                )}
              </div>
            );
          },
        )}
        <div className="sm:col-span-2">
          <div className="flex min-h-11 items-center gap-3">
            <label className="flex min-h-11 grow items-center gap-3 text-sm text-navy">
              <input
                type="checkbox"
                name="consent"
                required
                aria-invalid={!!errors.consent}
                aria-describedby={errors.consent ? "consent-error" : undefined}
                onChange={() => clear("consent")}
                className="size-5 shrink-0 accent-navy"
              />
              I have read the privacy notice and agree to share my details for
              this enquiry.
            </label>
          </div>
          <A
            href="/privacy-policy"
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-bronze underline underline-offset-4"
          >
            Read the privacy notice (opens in a new tab)
          </A>
          {errors.consent && (
            <p id="consent-error" className="text-sm text-[#9d2d2d]">
              {errors.consent}
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className={`${cta} w-full bg-navy text-white hover:bg-[#2a6046] disabled:bg-[#5a7a69] sm:w-auto`}
          >
            {state === "loading" ? "Sending…" : "Send Enquiry"}
            <Icon name="arrow" size={17} />
          </button>
        </div>
      </fieldset>
      {state === "ready" && (
        <div
          tabIndex={-1}
          ref={status}
          role="status"
          className="mt-5 rounded-[5px] border border-[#5b806b] bg-[#eff6f0] p-4 text-sm leading-6 text-[#1d563b]"
        >
          <p className="font-bold">Your enquiry has been sent.</p>
          <p>Thank you. We will reply to the email address you provided.</p>
        </div>
      )}
      {state === "failure" && (
        <div
          tabIndex={-1}
          ref={status}
          role="alert"
          className="mt-5 rounded-[5px] border border-[#9d2d2d] bg-[#fff4f1] p-4 text-sm leading-6 text-[#9d2d2d]"
        >
          We couldn’t send your enquiry. Check your connection and try again, or{" "}
          <a
            className="inline-flex min-h-11 items-center font-bold underline"
            href={`mailto:${email}`}
          >
            email us directly
          </a>
          .
        </div>
      )}
    </form>
  );
}
function Contact() {
  return (
    <>
      <PageHero
        title="Let's Build Something Meaningful."
        crumb="Contact"
        label="Contact us"
        desc={enquiry}
      />
      <section
        className={`${wrap} ${pad} grid items-start gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-15`}
      >
        <aside className="rounded-[5px] border border-beige bg-white p-5 sm:p-8 text-navy">
          <Label>Get in touch</Label>
          <h2 className={`${h3} mt-4`}>CLAY CONSULTS</h2>
          <p className="mt-2 mb-4 text-sm leading-6 text-muted">
            Let’s move your ideas forward.
          </p>
          <ContactLinks icons />
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
function Legal({ isPrivacy }: { isPrivacy: boolean }) {
  const title = isPrivacy ? "Privacy Policy" : "Terms and Conditions";
  return (
    <>
      <PageHero
        title={title}
        label="Legal information"
        desc="Draft for legal review. This page is a placeholder and is not a final policy or set of terms."
      />
      <div className={`${wrap} ${pad}`}>
        <div className="max-w-3xl space-y-6">
          {[
            ...(isPrivacy ? privacy : terms),
            [
              "Contact Information",
              "For questions about this draft, contact CLAY CONSULTS.",
            ],
          ].map(([heading, text], i) => (
            <section className="border-b border-beige pb-5" key={heading}>
              <h2 className={`${h3} text-navy`}>
                {String(i + 1).padStart(2, "0")}. {heading}
              </h2>
              <p className={`mt-3 ${copy}`}>{text}</p>
              {heading === "Contact Information" && (
                <a
                  className="inline-flex min-h-11 items-center break-all text-sm font-semibold text-bronze underline"
                  href={`mailto:${email}`}
                >
                  {email}
                </a>
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
function NotFound() {
  return (
    <section
      className={`${wrap} ${pad} grid items-center gap-10 text-navy md:grid-cols-[1fr_.45fr]`}
    >
      <div>
        <Label>Something went off course</Label>
        <h1 className="mt-4 text-[clamp(40px,5vw,66px)] leading-[1.08] font-extrabold tracking-[-.055em]">
          404 — Page Not Found.
        </h1>
        <p className={`mt-4 ${copy}`}>
          The page you are looking for may have been moved or is no longer
          available.
        </p>
        <div className="mt-7 grid gap-3 sm:flex">
          <Button href="/">Return Home</Button>
          <Button href="/services" variant="outline">
            Explore Our Services
          </Button>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="mx-auto text-gold [&>svg]:h-auto [&>svg]:max-w-full"
      >
        <BrandMark size={240} />
      </div>
    </section>
  );
}
function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 650);
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  return visible ? (
    <button
      aria-label="Back to top"
      className="fixed right-4 bottom-4 z-20 grid size-11 place-items-center rounded-[5px] border border-white/40 bg-navy text-white shadow-md hover:bg-[#2a6046] sm:right-6 sm:bottom-6"
      onClick={() => {
        document.getElementById("main-content")?.focus({ preventScroll: true });
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        });
      }}
    >
      <Icon name="up" />
    </button>
  ) : null;
}
const standardPages: Record<
  string,
  { title: string; description: string; view: ReactNode }
> = {
  "/": {
    title: "CLAY CONSULTS | Business Consulting & Professional Services",
    description:
      "Turn ideas into actionable strategies with Nigerian business advisory, project management, people development and digital marketing services.",
    view: <Home />,
  },
  "/about": {
    title: "About CLAY CONSULTS | Beyond Ideas. Into Impact.",
    description:
      "Learn about the vision, mission and values that guide CLAY CONSULTS and our commitment to our clients.",
    view: <About />,
  },
  "/services": {
    title: "Our Services | CLAY CONSULTS",
    description:
      "Explore four connected consulting services for business growth, effective project delivery, workforce development and brand visibility.",
    view: <ServicesOverview />,
  },
  "/our-approach": {
    title: "Our Approach: The CLAY Framework | CLAY CONSULTS",
    description:
      "See how Clarity, Leverage, Accelerate and Yield guide our consulting engagements from ideas to impact.",
    view: <Approach />,
  },
  "/who-we-serve": {
    title: "Who We Serve | CLAY CONSULTS",
    description:
      "Explore consulting support for startups, SMEs, established organisations, institutions, professionals and teams.",
    view: <AudiencePage />,
  },
  "/why-choose-us": {
    title: "Why Choose CLAY CONSULTS?",
    description:
      "Learn what to expect when you work with a consulting partner focused on practical execution, capable people and measurable progress.",
    view: (
      <>
        <PageHero
          title="Why Choose CLAY CONSULTS?"
          label="Why work with us"
          desc="Choosing the right consulting partner can make a significant difference in how a business plans, operates and grows. At CLAY CONSULTS, we combine strategic thinking with practical execution to deliver solutions that address real business needs."
        />
        <Reasons detail />
        <FinalCTA />
      </>
    ),
  },
  "/contact": {
    title: "Contact CLAY CONSULTS | Let's Build Something Meaningful",
    description:
      "Contact CLAY CONSULTS by email or phone to discuss business advisory, project management, people development or digital marketing.",
    view: <Contact />,
  },
  "/privacy-policy": {
    title: "Privacy Policy | CLAY CONSULTS",
    description:
      "Read the draft CLAY CONSULTS privacy policy, pending legal review.",
    view: <Legal isPrivacy />,
  },
  "/terms-and-conditions": {
    title: "Terms and Conditions | CLAY CONSULTS",
    description:
      "Read the draft CLAY CONSULTS website terms and conditions, pending legal review.",
    view: <Legal isPrivacy={false} />,
  },
};
export default function App() {
  const [url, setUrl] = useState(() => navPath() + location.search);
  const path = url.split("?")[0];
  const main = useRef<HTMLElement>(null);
  const initial = useRef(true);
  const index = services.findIndex((s) => servicePath(s.slug) === path);
  const service = services[index];
  const page =
    standardPages[path] ||
    (service
      ? {
          title: `${service.name} | CLAY CONSULTS`,
          description: service.summary,
          view: <ServiceDetail index={index} />,
        }
      : {
          title: "404 — Page Not Found | CLAY CONSULTS",
          description:
            "This page could not be found. Return to CLAY CONSULTS or explore our services.",
          view: <NotFound />,
        });
  useEffect(() => {
    const pop = () => setUrl(navPath() + location.search);
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, []);
  useEffect(() => {
    document.title = page.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", page.description);
    if (!initial.current) {
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
    initial.current = false;
    if (
      !main.current ||
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.animate(
              [
                { opacity: 0.83, transform: "translateY(9px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              { duration: 480, easing: "ease-out" },
            );
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    main.current.querySelectorAll("section").forEach((section) => {
      if (section.getBoundingClientRect().top >= window.innerHeight)
        observer.observe(section);
    });
    return () => observer.disconnect();
  }, [url, page.title, page.description]);
  const go = (next: string) => {
    if (next === url) {
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
      return;
    }
    history.pushState(null, "", next);
    setUrl(next);
  };
  return (
    <Router.Provider value={{ path, go }}>
      <a
        href="#main-content"
        className="fixed top-2 left-2 z-50 -translate-y-24 rounded bg-navy p-3 text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main
        id="main-content"
        key={url}
        ref={main}
        tabIndex={-1}
        className="scroll-mt-21 focus:outline-none"
      >
        {page.view}
      </main>
      <Footer />
      <BackToTop />
    </Router.Provider>
  );
}
