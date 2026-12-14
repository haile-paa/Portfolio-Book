import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import {
  LuArrowUpRight,
  LuAward,
  LuBriefcase,
  LuCode,
  LuFileText,
  LuGithub,
  LuGraduationCap,
  LuLayoutGrid,
  LuLinkedin,
  LuMail,
  LuMapPin,
  LuMessageCircle,
  LuMoon,
  LuServer,
  LuSmartphone,
  LuGlobe,
  LuSun,
  LuUser,
} from "react-icons/lu";
import Scene from "./components/Scene";
import Chat from "./components/Chat";
import {
  ABOUT,
  CONTACT,
  JOURNEY,
  PROFILE,
  PROJECTS,
  RESUME,
  STACK,
  type Milestone,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
} from "./data";

const ease = [0.2, 0.7, 0.2, 1] as const;
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.7, ease },
} as const;
const wrap = "px-6 md:px-10 max-w-[1040px] mx-auto";

function H2({ a, b, right }: { a: string; b: string; right?: React.ReactNode }) {
  return (
    <div className='flex items-end justify-between gap-4'>
      <h2 className='disp font-semibold text-3xl md:text-4xl'>
        {a} <span className='mut'>{b}</span>
      </h2>
      {right}
    </div>
  );
}

/* ---------- Dock (floating bottom navigation) ---------- */

const DOCK = [
  { id: "work", label: "Work", Icon: LuLayoutGrid },
  { id: "about", label: "About", Icon: LuUser },
  { id: "journey", label: "Journey", Icon: LuBriefcase },
  { id: "craft", label: "Craft", Icon: LuCode },
  { id: "contact", label: "Contact", Icon: LuMessageCircle },
] as const;

function Dock() {
  const [active, setActive] = useState("top");
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme ?? "dark",
  );

  useEffect(() => {
    const ids = ["top", ...DOCK.map((d) => d.id)];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const flip = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable */
    }
  };

  const item =
    "relative grid h-10 w-10 sm:h-11 sm:w-11 place-items-center rounded-full transition-colors hover:bg-[color-mix(in_srgb,var(--fg)_9%,transparent)]";
  return (
    <nav
      aria-label='Sections'
      className='fixed left-1/2 -translate-x-1/2 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl shadow-2xl'
      style={{
        borderColor: "var(--ln)",
        background: "color-mix(in srgb, var(--bg) 72%, transparent)",
      }}
    >
      <a href='#top' className={item} aria-label='Home' title='Home'>
        <img
          src={PROFILE.photo}
          alt=''
          width={32}
          height={32}
          className='h-8 w-8 rounded-full object-cover object-top'
        />
      </a>
      <span className='mx-1 h-6 w-px' style={{ background: "var(--ln)" }} />
      {DOCK.map(({ id, label, Icon }) => (
        <a
          key={id}
          href={"#" + id}
          className={item}
          aria-label={label}
          title={label}
          aria-current={active === id ? "true" : undefined}
          style={
            active === id
              ? { background: "color-mix(in srgb, var(--fg) 11%, transparent)" }
              : undefined
          }
        >
          <Icon size={19} aria-hidden />
          {active === id && (
            <span
              aria-hidden
              className='absolute bottom-1 h-1 w-1 rounded-full'
              style={{ background: "var(--ac)" }}
            />
          )}
        </a>
      ))}
      <span className='mx-1 h-6 w-px' style={{ background: "var(--ln)" }} />
      <button
        type='button'
        onClick={flip}
        className={item}
        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        title='Theme'
      >
        {theme === "dark" ? <LuSun size={19} aria-hidden /> : <LuMoon size={19} aria-hidden />}
      </button>
    </nav>
  );
}

/* ---------- Hero ---------- */

function LocalTime() {
  const fmt = () => {
    try {
      return new Date().toLocaleTimeString("en-GB", {
        timeZone: "Africa/Addis_Ababa",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "";
    }
  };
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 30000);
    return () => clearInterval(id);
  }, []);
  return t ? (
    <span className='mono text-xs'>
      {t} <span className='mut'>local time</span>
    </span>
  ) : null;
}

function Avatar() {
  return (
    <img
      src={PROFILE.photo}
      alt={PROFILE.photoAlt}
      width={128}
      height={128}
      className='h-28 w-28 md:h-32 md:w-32 rounded-full object-cover object-top border ln'
    />
  );
}

function Hero() {
  const social = [
    { href: CONTACT.github, label: "GitHub", Icon: LuGithub },
    { href: CONTACT.linkedin, label: "LinkedIn", Icon: LuLinkedin },
    { href: "mailto:" + CONTACT.email, label: "Email", Icon: LuMail },
  ];
  return (
    <header id='top' className={wrap + " pt-10 md:pt-14 pb-12"}>
      <div className='grid md:grid-cols-[1fr_1fr] items-center gap-10 md:gap-6'>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <Avatar />
          <h1 className='disp font-semibold text-4xl sm:text-5xl lg:text-[3.3rem] mt-4 leading-[1.05]'>
            {PROFILE.name}
          </h1>
          <p className='mut text-xl mt-3'>{PROFILE.title}</p>
          <p className='mt-6 max-w-md leading-relaxed text-lg'>
            {PROFILE.about[0]}
          </p>
          <p className='mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm mut'>
            <span className='inline-flex items-center gap-1.5'>
              <LuMapPin size={15} aria-hidden /> Addis Ababa, Ethiopia
            </span>
            <LocalTime />
          </p>
          <div className='mt-7 flex flex-wrap items-center gap-3'>
            <a
              href={RESUME}
              target='_blank'
              rel='noopener noreferrer'
              className='btn btn-solid'
            >
              View resume
            </a>
            <a href='#contact' className='btn btn-line'>
              Get in touch
            </a>
            <a href='#work' className='btn px-2 mut hover:text-[var(--fg)]'>
              See my work <LuArrowUpRight size={16} aria-hidden />
            </a>
          </div>
          <ul className='mt-7 flex gap-2.5'>
            {social.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel='noopener noreferrer'
                  aria-label={label}
                  title={label}
                  className='grid h-10 w-10 place-items-center rounded-full border ln mut transition-colors hover:text-[var(--fg)] hover:border-[var(--ln-hi)]'
                >
                  <Icon size={17} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </motion.div>
        <Scene />
      </div>
    </header>
  );
}

/* ---------- Work ---------- */

const STATUS_DOT: Record<ProjectStatus, string> = {
  Live: "#2BB89A",
  "In progress": "#F2A93B",
  "Coming soon": "#8D8D96",
};

function host(p: Project) {
  try {
    return new URL(p.links[0].href).host;
  } catch {
    return "";
  }
}

function Poster({ p }: { p: Project }) {
  if (p.img)
    return (
      <img
        src={p.img}
        alt={`${p.name} poster`}
        loading='lazy'
        className='h-full w-full object-contain'
      />
    );
  const initials = p.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
  return (
    <div
      role='img'
      aria-label={`${p.name} poster coming soon`}
      className='ph relative grid h-full w-full place-items-center overflow-hidden'
    >
      <span
        aria-hidden
        className='disp absolute select-none font-semibold leading-none opacity-[.06] text-[clamp(6rem,16vw,11rem)]'
      >
        {initials}
      </span>
      <div className='relative text-center px-4'>
        <p className='disp font-semibold text-2xl'>{p.name}</p>
        <p className='mut mt-1 text-sm'>Poster coming soon</p>
      </div>
    </div>
  );
}

function ProjectCard({ p, n }: { p: Project; n: number }) {
  const [main, ...more] = p.links;
  const h = host(p);
  return (
    <motion.article
      {...reveal}
      className='surface group relative flex flex-col p-4 transition-colors hover:border-[var(--ln-hi)]'
    >
      <div className='mono flex items-center gap-3 text-[11px] mut'>
        <span>{String(n).padStart(2, "0")}</span>
        <span
          aria-hidden
          className='h-px w-8'
          style={{ background: "var(--ac)" }}
        />
        <span className='inline-flex items-center gap-1.5 uppercase'>
          <span
            aria-hidden
            className='h-1.5 w-1.5 rounded-full'
            style={{ background: STATUS_DOT[p.status] }}
          />
          {p.status}
        </span>
        <span className='ml-auto truncate normal-case'>{h}</span>
      </div>
      <div
        className='mt-3 aspect-video overflow-hidden rounded-xl border ln'
        style={{ background: "var(--bg)" }}
      >
        <Poster p={p} />
      </div>
      <div className='mt-4 flex items-start justify-between gap-3'>
        <div className='min-w-0'>
          <h3 className='disp text-xl font-semibold leading-tight'>
            {p.name}
            {p.year && <span className='mut text-sm font-normal ml-2'>{p.year}</span>}
          </h3>
          <p className='mut text-sm mt-0.5'>{p.kind}</p>
        </div>
        {main && (
          <a
            href={main.href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`${main.label}: ${p.name}`}
            className='grid h-9 w-9 shrink-0 place-items-center rounded-full border ln transition-colors group-hover:bg-[var(--fg)] group-hover:text-[var(--bg)] after:absolute after:inset-0 after:rounded-2xl'
          >
            <LuArrowUpRight size={17} aria-hidden />
          </a>
        )}
      </div>
      <p className='mt-3 text-sm leading-relaxed text-[color-mix(in_srgb,var(--fg)_78%,transparent)]'>
        {p.desc}
      </p>
      <ul className='mt-4 flex flex-wrap gap-2' aria-label='Built with'>
        {p.tags.map((t) => (
          <li key={t} className='chip'>
            {t}
          </li>
        ))}
      </ul>
      {more.length > 0 && (
        <div className='relative z-10 mt-4 flex flex-wrap gap-3 text-sm'>
          {more.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target='_blank'
              rel='noopener noreferrer'
              className='underline underline-offset-4 mut hover:text-[var(--fg)]'
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </motion.article>
  );
}

// How many projects show at first, and how many more each "Show more" click adds.
const PROJECTS_PER_PAGE = 2;

const TABS: { id: ProjectCategory; label: string }[] = [
  { id: "website", label: "Websites" },
  { id: "app", label: "Applications" },
];

function Work() {
  // Websites are selected by default.
  const [tab, setTab] = useState<ProjectCategory>("website");
  const [shown, setShown] = useState(PROJECTS_PER_PAGE);
  const items = PROJECTS.filter((p) => p.category === tab);
  const n = items.length;
  const visible = Math.min(shown, n);
  const left = n - visible;
  const pick = (t: ProjectCategory) => {
    setTab(t);
    setShown(PROJECTS_PER_PAGE);
  };
  return (
    <section id='work' className={wrap + " py-16"}>
      <motion.div {...reveal}>
        <H2
          a="Things I've"
          b='built.'
          right={
            <a
              href={CONTACT.github}
              target='_blank'
              rel='noopener noreferrer'
              className='mut text-sm hover:text-[var(--fg)] inline-flex items-center gap-1'
            >
              GitHub <LuArrowUpRight size={14} aria-hidden />
            </a>
          }
        />
        <p className='mut mt-3 max-w-md'>
          Websites that run in the browser and apps for your phone, from the
          first screen to the server.
        </p>
        <div
          role='tablist'
          aria-label='Project type'
          className='mt-8 inline-flex rounded-full border p-1'
          style={{ borderColor: "var(--ln)" }}
        >
          {TABS.map((t) => {
            const on = tab === t.id;
            const count = PROJECTS.filter((p) => p.category === t.id).length;
            return (
              <button
                key={t.id}
                type='button'
                role='tab'
                id={"tab-" + t.id}
                aria-selected={on}
                aria-controls='work-panel'
                onClick={() => pick(t.id)}
                className='rounded-full px-5 py-2 text-sm font-medium transition-colors'
                style={
                  on
                    ? { background: "var(--fg)", color: "var(--bg)" }
                    : { color: "var(--mut)" }
                }
              >
                {t.label}
                <span className='mono ml-2 text-[11px] opacity-70'>{count}</span>
              </button>
            );
          })}
        </div>
      </motion.div>
      <div
        id='work-panel'
        role='tabpanel'
        aria-labelledby={"tab-" + tab}
        className='mt-8 grid gap-4 sm:grid-cols-2'
      >
        {items.slice(0, visible).map((p, i) => (
          <ProjectCard key={p.id} p={p} n={i + 1} />
        ))}
      </div>
      {n > PROJECTS_PER_PAGE && (
        <div className='mt-10 flex flex-col items-center gap-4'>
          <p className='mut text-sm' aria-live='polite'>
            Showing {visible} of {n}
          </p>
          {left > 0 ? (
            <button
              type='button'
              className='btn btn-solid'
              onClick={() => setShown(visible + PROJECTS_PER_PAGE)}
            >
              Show {Math.min(PROJECTS_PER_PAGE, left)} more
            </button>
          ) : (
            <button
              type='button'
              className='btn btn-line'
              onClick={() => {
                setShown(PROJECTS_PER_PAGE);
                document.getElementById("work")?.scrollIntoView();
              }}
            >
              Show less
            </button>
          )}
        </div>
      )}
    </section>
  );
}

/* ---------- About ---------- */

const DOES_ICON = [LuSmartphone, LuGlobe, LuServer];

function About() {
  const live = PROJECTS.filter((p) => p.status === "Live").length;
  const facts: [string, string][] = [
    ["Products live", String(live)],
    ...ABOUT.facts,
  ];
  return (
    <section id='about' className={wrap + " py-16"}>
      <motion.div {...reveal}>
        <H2 a='About' b='me.' />
      </motion.div>
      <div className='mt-8 grid gap-8 md:grid-cols-12 md:gap-12 items-start'>
        <motion.div {...reveal} className='md:col-span-4'>
          <img
            src={PROFILE.photo}
            alt={PROFILE.photoAlt}
            width={800}
            height={977}
            loading='lazy'
            className='aspect-[4/5] w-full max-w-sm rounded-2xl object-cover object-top border ln'
          />
        </motion.div>
        <motion.div {...reveal} className='md:col-span-8'>
          <div className='space-y-4 text-lg leading-relaxed max-w-xl'>
            {ABOUT.story.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <ul className='mt-8 grid gap-3 sm:grid-cols-3'>
            {ABOUT.does.map((d, i) => {
              const Icon = DOES_ICON[i % DOES_ICON.length];
              return (
                <li key={d.title} className='surface p-4'>
                  <Icon size={18} className='mut' aria-hidden />
                  <p className='mt-3 font-medium'>{d.title}</p>
                  <p className='mut mt-1 text-sm leading-relaxed'>{d.text}</p>
                </li>
              );
            })}
          </ul>
          <dl className='mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5'>
            {facts.map(([k, v]) => (
              <div key={k} className='border-t ln pt-3'>
                <dt className='mono text-[11px] uppercase mut'>{k}</dt>
                <dd className='mt-1'>{v}</dd>
              </div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Journey ---------- */

const KIND_ICON: Record<Milestone["kind"], typeof LuBriefcase> = {
  work: LuBriefcase,
  study: LuGraduationCap,
  training: LuAward,
};

function Journey() {
  return (
    <section id='journey' className={wrap + " py-16"}>
      <motion.div {...reveal}>
        <H2 a='Career' b='journey.' />
      </motion.div>
      <motion.ul {...reveal} className='mt-8 surface divide-y' style={{ borderColor: "var(--ln)" }}>
        {JOURNEY.map((m) => {
          const Icon = KIND_ICON[m.kind];
          return (
            <li
              key={m.title + m.when}
              className='flex items-center gap-4 px-4 py-4 sm:px-5 border-[var(--ln)]'
            >
              <span className='grid h-10 w-10 shrink-0 place-items-center rounded-full border ln mut'>
                <Icon size={18} aria-hidden />
              </span>
              <div className='min-w-0 flex-1'>
                <p className='font-medium leading-snug'>{m.title}</p>
                <p className='mut text-sm'>{m.org}</p>
              </div>
              <div className='text-right text-sm shrink-0'>
                <p className='mono text-xs'>{m.when}</p>
                {m.note && <p className='mut text-xs mt-0.5'>{m.note}</p>}
              </div>
            </li>
          );
        })}
      </motion.ul>
    </section>
  );
}

/* ---------- Craft ---------- */

function Craft() {
  return (
    <section id='craft' className={wrap + " py-16"}>
      <motion.div {...reveal}>
        <H2 a='Craft,' b='with code.' />
        <p className='mut mt-3 max-w-lg'>
          I take a product from the phone screen to the server, the database and
          the site that explains it.
        </p>
      </motion.div>
      <motion.div {...reveal} className='surface mt-8 divide-y' style={{ borderColor: "var(--ln)" }}>
        {STACK.map((g) => (
          <div
            key={g.group}
            className='grid sm:grid-cols-[11rem_1fr] gap-3 sm:gap-6 px-4 py-5 sm:px-5 border-[var(--ln)]'
          >
            <h3 className='mut text-sm pt-1'>{g.group}</h3>
            <ul className='flex flex-wrap gap-2'>
              {g.items.map(({ name, Icon, color }) => (
                <li key={name} className='chip !px-3 !py-1.5 !text-sm'>
                  <Icon size={16} color={color} aria-hidden />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

/* ---------- Contact + footer ---------- */

function Contact() {
  const small = [
    { href: CONTACT.github, label: "GitHub", sub: "haile-paa", Icon: LuGithub },
    { href: CONTACT.linkedin, label: "LinkedIn", sub: "haileyesus-404795264", Icon: LuLinkedin },
  ];
  const card =
    "surface group flex items-center gap-4 p-5 transition-colors hover:border-[var(--ln-hi)]";
  return (
    <section id='contact' className={wrap + " pt-16 pb-8"}>
      <motion.div {...reveal}>
        <H2 a="Let's work" b='together.' />
        <p className='mut mt-3 max-w-lg'>
          Have an idea, a product or a role in mind? Send a note.
        </p>
      </motion.div>
      <motion.div {...reveal} className='mt-8 grid gap-4 sm:grid-cols-2'>
        <a className={card} href={"mailto:" + CONTACT.email}>
          <span className='grid h-11 w-11 place-items-center rounded-full border ln'>
            <LuMail size={19} aria-hidden />
          </span>
          <span className='min-w-0'>
            <span className='block mut text-sm'>Email</span>
            <span className='block truncate font-medium'>{CONTACT.email}</span>
          </span>
          <LuArrowUpRight size={18} className='ml-auto mut' aria-hidden />
        </a>
        <a className={card} href={RESUME} target='_blank' rel='noopener noreferrer'>
          <span className='grid h-11 w-11 place-items-center rounded-full border ln'>
            <LuFileText size={19} aria-hidden />
          </span>
          <span className='min-w-0'>
            <span className='block mut text-sm'>Resume</span>
            <span className='block font-medium'>View the PDF</span>
          </span>
          <LuArrowUpRight size={18} className='ml-auto mut' aria-hidden />
        </a>
        {small.map(({ href, label, sub, Icon }) => (
          <a key={label} className={card} href={href} target='_blank' rel='noopener noreferrer'>
            <span className='grid h-11 w-11 place-items-center rounded-full border ln'>
              <Icon size={19} aria-hidden />
            </span>
            <span className='min-w-0'>
              <span className='block mut text-sm'>{label}</span>
              <span className='block truncate font-medium'>{sub}</span>
            </span>
            <LuArrowUpRight size={18} className='ml-auto mut' aria-hidden />
          </a>
        ))}
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className='overflow-hidden pb-28 pt-10'>
      <p
        aria-hidden
        className='wordmark disp select-none text-center font-semibold leading-none text-[clamp(7rem,28vw,22rem)]'
      >
        Haile<span style={{ color: "var(--ac)", WebkitTextFillColor: "var(--ac)" }}>.</span>
      </p>
      <p className='mut text-center text-sm -mt-4 md:-mt-10 relative'>
        © 2026 {PROFILE.name}
      </p>
    </footer>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion='user'>
      <main>
        <Hero />
        <Work />
        <About />
        <Journey />
        <Craft />
        <Contact />
      </main>
      <Footer />
      <Dock />
      <Chat />
    </MotionConfig>
  );
}
