import { useRef, useState, type ReactNode } from "react";
import { motion, type Variants } from "framer-motion";
import Scene from "./components/Scene";
import Chat from "./components/Chat";
import {
  CONTACT,
  PROFILE,
  PROJECTS,
  RESUME,
  STACK,
  type Project,
  type ProjectStatus,
} from "./data";

const ease = [0.2, 0.7, 0.2, 1] as const;
const stagger: Variants = { show: { transition: { staggerChildren: 0.14 } } };
const rise: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};
const wrap = "px-6 md:px-12 max-w-[1280px] mx-auto";
const amberBtn = { background: "var(--ac)", color: "#14201C" };

function Tilt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const b = ref.current!.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5,
      y = (e.clientY - b.top) / b.height - 0.5;
    ref.current!.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.02)`;
  };
  return (
    <div
      ref={ref}
      onPointerMove={move}
      onPointerLeave={() => (ref.current!.style.transform = "")}
      className='transition-transform duration-200 will-change-transform'
    >
      {children}
    </div>
  );
}

function Hero() {
  return (
    <header id='top' className='hero'>
      <nav className='flex items-center justify-between px-6 md:px-12 py-6'>
        <a
          href='#top'
          className='flex items-center gap-3'
          aria-label={PROFILE.name + ", home"}
        >
          <img
            src={PROFILE.photo}
            alt=''
            width={40}
            height={40}
            className='h-10 w-10 rounded-full object-cover object-top ring-2 ring-[var(--ac)]'
          />
          <span className='disp font-extrabold text-lg hidden sm:inline'>
            {PROFILE.name}
          </span>
        </a>
        <div className='flex gap-5 sm:gap-6 text-sm text-[#B9C7C0]'>
          {["Work", "About", "Stack", "Contact"].map((l) => (
            <a
              key={l}
              href={"#" + l.toLowerCase()}
              className='hover:text-white transition-colors'
            >
              {l}
            </a>
          ))}
        </div>
      </nav>
      <div className={wrap + " pb-10 grid md:grid-cols-2 items-center gap-4"}>
        <motion.div variants={stagger} initial='hidden' animate='show'>
          <motion.h1
            variants={rise}
            className='disp font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[.98]'
          >
            Haileyesus
            <br />
            Eyasu
          </motion.h1>
          <motion.p
            variants={rise}
            className='mt-6 text-lg md:text-xl text-[#C5D1CB] max-w-md'
          >
            Full-stack developer. I build mobile apps and the web platforms
            behind them.
          </motion.p>
          <motion.div variants={rise} className='mt-9 flex flex-wrap gap-3'>
            <a href='#work' className='btn' style={amberBtn}>
              See my work
            </a>
            <a
              href={RESUME}
              target='_blank'
              rel='noopener noreferrer'
              className='btn border border-[#41594F] hover:bg-white/5'
            >
              View Resume
            </a>
            <a
              href='#contact'
              className='btn border border-[#41594F] hover:bg-white/5'
            >
              Get in touch
            </a>
          </motion.div>
        </motion.div>
        <Scene />
      </div>
    </header>
  );
}

const STATUS_DOT: Record<ProjectStatus, string> = {
  Live: "#2BB89A",
  "In progress": "#F2A93B",
  "Coming soon": "#93A39B",
};

function Poster({ p }: { p: Project }) {
  if (p.img)
    return (
      <img
        src={p.img}
        alt={`${p.name} poster`}
        loading='lazy'
        className='w-full block'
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
      className='hero relative grid aspect-video place-items-center overflow-hidden'
    >
      <span
        aria-hidden
        className='disp absolute select-none font-extrabold leading-none text-[#F3EFE4]/[.07] text-[clamp(7rem,22vw,16rem)]'
      >
        {initials}
      </span>
      <div className='relative text-center px-6'>
        <p className='disp font-extrabold text-3xl md:text-4xl'>{p.name}</p>
        <p className='mt-2 text-sm text-[#B9C7C0]'>Poster coming soon</p>
      </div>
    </div>
  );
}

function ProjectCard({ p, flip }: { p: Project; flip: boolean }) {
  const [main, ...more] = p.links;
  const frame = "block overflow-hidden rounded-2xl border ln shadow-xl";
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease }}
      className='grid md:grid-cols-12 gap-8 md:gap-12 items-center py-14 border-t ln'
    >
      <div className={"md:col-span-7 " + (flip ? "md:order-2" : "")}>
        <Tilt>
          {main ? (
            <a
              href={main.href}
              target='_blank'
              rel='noopener noreferrer'
              aria-label={`${main.label}: ${p.name}`}
              className={frame}
            >
              <Poster p={p} />
            </a>
          ) : (
            <div className={frame}>
              <Poster p={p} />
            </div>
          )}
        </Tilt>
      </div>
      <div className='md:col-span-5'>
        <div className='flex items-center gap-3 text-sm'>
          <span className='inline-flex items-center gap-2 rounded-full border ln px-3 py-1 font-medium'>
            <span
              aria-hidden
              className='h-2 w-2 rounded-full'
              style={{ background: STATUS_DOT[p.status] }}
            />
            {p.status}
          </span>
          {p.year && <span className='mut'>{p.year}</span>}
        </div>
        <h3 className='disp font-extrabold text-4xl mt-4'>{p.name}</h3>
        <p className='mut mt-1'>{p.kind}</p>
        <p className='mt-4 leading-relaxed max-w-md'>{p.desc}</p>
        <ul className='mt-5 flex flex-wrap gap-2' aria-label='Built with'>
          {p.tags.map((t) => (
            <li key={t} className='chip'>
              {t}
            </li>
          ))}
        </ul>
        {main && (
          <div className='mt-7 flex flex-wrap gap-3'>
            <a
              href={main.href}
              target='_blank'
              rel='noopener noreferrer'
              className='btn btn-solid'
            >
              {main.label}
            </a>
            {more.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target='_blank'
                rel='noopener noreferrer'
                className='btn btn-line'
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.article>
  );
}

// How many projects show at first, and how many more each "Show more" click adds.
const PROJECTS_PER_PAGE = 2;

function Work() {
  const n = PROJECTS.length;
  const [shown, setShown] = useState(PROJECTS_PER_PAGE);
  const visible = Math.min(shown, n);
  const left = n - visible;
  return (
    <section id='work' className={wrap + " py-24"}>
      <h2 className='disp font-extrabold text-4xl md:text-5xl'>
        Selected work
      </h2>
      <p className='mut mt-3 max-w-md'>
        {n} {n === 1 ? "app" : "apps"} I designed and built, from the phone
        screen to the server.
      </p>
      <div className='mt-12'>
        {PROJECTS.slice(0, visible).map((p, i) => (
          <ProjectCard key={p.id} p={p} flip={i % 2 === 1} />
        ))}
      </div>
      {n > PROJECTS_PER_PAGE && (
        <div className='border-t ln pt-10 flex flex-col items-center gap-4'>
          <p className='mut text-sm' aria-live='polite'>
            Showing {visible} of {n} projects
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

function About() {
  const live = PROJECTS.filter((p) => p.status === "Live").length;
  const facts: [string, string][] = [
    ["Apps live", String(live)],
    ["Mobile", "React Native, Expo"],
    ["Web", "React, Tailwind, Three.js"],
    ["Backend", "Golang, MongoDB"],
  ];
  return (
    <section id='about' className={wrap + " pb-24"}>
      <div className='grid md:grid-cols-12 gap-10 md:gap-16 items-center border-t ln pt-20'>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className='md:col-span-4'
        >
          <div className='relative max-w-sm mx-auto md:mx-0'>
            <div
              aria-hidden
              className='absolute inset-0 translate-x-3 translate-y-3 rounded-3xl border-2'
              style={{ borderColor: "var(--ac)" }}
            />
            <img
              src={PROFILE.photo}
              alt={PROFILE.photoAlt}
              width={800}
              height={977}
              loading='lazy'
              className='relative aspect-[4/5] w-full rounded-3xl object-cover object-top border ln'
            />
          </div>
        </motion.div>
        <div className='md:col-span-8'>
          <h2 className='disp font-extrabold text-4xl md:text-5xl'>About</h2>
          <div className='mt-6 space-y-4 max-w-xl leading-relaxed text-lg'>
            {PROFILE.about.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <dl className='mt-10 grid grid-cols-2 gap-x-8 gap-y-6 max-w-xl'>
            {facts.map(([k, v]) => (
              <div key={k} className='border-t ln pt-3'>
                <dt className='mut text-sm'>{k}</dt>
                <dd className='mt-1 font-semibold'>{v}</dd>
              </div>
            ))}
          </dl>
          <div className='mt-10 flex flex-wrap gap-3'>
            <a className='btn btn-solid' href={"mailto:" + CONTACT.email}>
              Email me
            </a>
            <a
              className='btn btn-line'
              href={RESUME}
              target='_blank'
              rel='noopener noreferrer'
            >
              View Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stack() {
  return (
    <section id='stack' className={wrap + " pb-24"}>
      <h2 className='disp font-extrabold text-4xl md:text-5xl'>Stack</h2>
      <p className='mut mt-3 max-w-lg'>
        I take a product from the phone screen to the server, the database and
        the site that explains it.
      </p>
      <div className='mt-10'>
        {STACK.map((g) => (
          <div
            key={g.group}
            className='grid sm:grid-cols-[14rem_1fr] gap-4 sm:gap-6 py-6 border-t ln'
          >
            <h3 className='font-semibold'>{g.group}</h3>
            <motion.ul
              variants={stagger}
              initial='hidden'
              whileInView='show'
              viewport={{ once: true }}
              className='flex flex-wrap gap-3'
            >
              {g.items.map(({ name, Icon, color }) => (
                <motion.li
                  key={name}
                  variants={rise}
                  whileHover={{ y: -4, rotate: -2 }}
                  className='flex items-center gap-2.5 px-4 py-2.5 rounded-xl border ln'
                >
                  <Icon size={22} color={color} aria-hidden />
                  <span className='text-sm font-medium'>{name}</span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id='contact' className='hero px-6 md:px-12 py-24'>
      <div className='max-w-[1280px] mx-auto'>
        <h2 className='disp font-extrabold text-4xl md:text-6xl max-w-2xl leading-[1.02]'>
          Have an app in mind? Let's build it.
        </h2>
        <div className='mt-9 flex flex-wrap gap-3'>
          <a className='btn' style={amberBtn} href={"mailto:" + CONTACT.email}>
            Email me
          </a>
          <a
            className='btn border border-[#41594F] hover:bg-white/5'
            href={CONTACT.linkedin}
            target='_blank'
            rel='noopener noreferrer'
          >
            LinkedIn
          </a>
          <a
            className='btn border border-[#41594F] hover:bg-white/5'
            href={CONTACT.github}
            target='_blank'
            rel='noopener noreferrer'
          >
            GitHub
          </a>
        </div>
        <p className='mt-20 text-sm text-[#93A39B]'>© 2026 {PROFILE.name}</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <main>
        <Hero />
        <Work />
        <About />
        <Stack />
        <Contact />
      </main>
      <Chat />
    </>
  );
}
