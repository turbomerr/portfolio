'use client'

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Icon } from '@iconify/react'
import "@/lib/icons";
import Link from "next/link";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import ContactSection from "@/components/ContactSection";
import {
  Github,
  Linkedin,
  ArrowRight,
  ExternalLink,
  Download,
  Sun,
  Moon,
  Code2,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";


type Theme = "light" | "dark";

type ThemeCtx = { theme: Theme; setTheme: (t: Theme) => void };
const ThemeContext = createContext<ThemeCtx | null>(null);

function LocalThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    try {
      const stored = (localStorage.getItem("theme") as Theme | null) ?? null;
      const systemDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
      setThemeState(stored === "light" || stored === "dark" ? stored : systemDark ? "dark" : "light");
    } catch { }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") root.classList.add("dark");
    else root.classList.remove("dark");
    try { localStorage.setItem("theme", theme); } catch { }
  }, [theme]);

  const setTheme = (t: Theme) => setThemeState(t);

  const value = useMemo(() => ({ theme, setTheme }), [theme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

function useLocalTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useLocalTheme must be used within LocalThemeProvider");
  return ctx;
}

function ModeToggle() {
  const { theme, setTheme } = useLocalTheme();
  const isDark = useMemo(() => theme === "dark", [theme]);
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="gap-2"
      aria-label="Toggle theme"
      data-testid="mode-toggle"
    >
      <Sun className="h-4 w-4 hidden dark:block" />
      <Moon className="h-4 w-4 block dark:hidden" />
      <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
    </Button>
  );
}

const ease = [0.22, 1, 0.36, 1] as const;

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

function Section(
  {
    id,
    className,
    children,
    focusKey,
  }: { id: string; className?: string; children: React.ReactNode; focusKey: string }
) {
  const controls = useAnimation();

  useEffect(() => {
    if (focusKey === id) {
      (async () => {
        await controls.start({ scale: [1, 1.02, 1], transition: { duration: 0.6, ease } });
      })();
    }
  }, [focusKey, id, controls]);

  return (
    <motion.section
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={fadeIn}
      data-anim="section"
    >
      <motion.div variants={stagger} animate={controls}>
        {children}
      </motion.div>
    </motion.section>
  );
}

const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
] as const;

const socials = [
  { href: "https://github.com/turbomerr", icon: Github, label: "GitHub" },
  { href: "https://www.linkedin.com/in/omer-gokbakar/", icon: Linkedin, label: "LinkedIn" },
] as const;

const projects = [
  {
    title: "Yudum: Water Tracker (iOS)",
    description:
      "A hydration tracker I designed, built and shipped solo to the App Store. Bali, a friendly whale, fills with the colour of every drink you log. One-tap logging from Home & Lock Screen widgets, the Dynamic Island, notifications, Control Center and Siri; 16 built-in drinks counted by their water content; smart reminders, streaks with unlockable costumes and bottles, Apple Health sync and 6 languages. Privacy by design: no account, no ads, no tracking.",
    tags: ["Swift", "SwiftUI", "WidgetKit", "App Intents", "HealthKit", "iOS 17+"],
    links: [
      {
        href: "https://apps.apple.com/app/id6839839110",
        label: "App Store",
      },
    ],
  },
  {
    title: "Deutsch Wall",
    description:
      "A German learning platform for Turkish speakers that I conceived, built and run on my own: \"One reel. One rule. One step forward.\" Includes a placement test, an A1–B2 grammar roadmap with interactive mini lessons, a reading library with vocabulary saving, listening and writing practice, and timed DSH mock exams with AI feedback (OpenAI) and German audio generated with ElevenLabs. Type-safe API contract with OpenAPI + Orval, Clerk authentication and a pnpm monorepo.",
    tags: [
      "React 19",
      "TypeScript",
      "Tailwind",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Drizzle ORM",
      "OpenAPI",
      "OpenAI",
      "ElevenLabs",
    ],
    links: [
      {
        href: "https://deutschwall.com/",
        label: "Live",
      },
    ],
  },
  {
    title: "Classic Cuts – Client Website (Freelance)",
    description:
      "Website for a hair salon in Wuppertal, built for a paying client: designed, developed and launched end to end, and maintained on an ongoing basis. One-page German site with services and price list, salon presentation, photo gallery, Google reviews, Instagram, map and directions, and phone booking. I set up the domain, hosting and SEO – the site ranks #1 on Google for the salon's name.",
    tags: ["HTML", "CSS", "JavaScript", "SEO", "Freelance"],
    links: [
      {
        href: "https://classic-cuts.eu",
        label: "Live",
      },
      {
        href: "https://github.com/turbomerr/classic-cuts",
        label: "Code",
      },
    ],
  },
  {
    title: "Versewalll",
    description:
      "A full-stack web app that turns Quran verses into AI-generated phone wallpapers. Users pick a verse, choose a theme or write their own prompt, and Versewalll creates a unique wallpaper with BFL FLUX 2 Pro, drawing the Arabic verse and its translation on canvas; generation keeps running in the background while they browse. Includes a ready-made wallpaper store and is monetized with Stripe credit packages and monthly subscriptions.",
    tags: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind",
      "Express 5",
      "PostgreSQL",
      "Drizzle ORM",
      "FLUX 2 Pro",
      "Stripe",
    ],
    links: [
      {
        href: "https://versewalll.com/",
        label: "Demo",
      },
      {
        href: "https://github.com/turbomerr/versewalll",
        label: "Code",
      },
    ],
  },
  {
    title: "Aircraft Sellsite",
    description:
      "An aircraft marketplace backend application built with TypeScript, Node.js and Express. It includes secure user authentication, MongoDB-based data management and Stripe payment integration for aircraft-related transactions.",
    tags: [
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Stripe",
    ],
    links: [
      {
        href: "https://github.com/turbomerr/aircraft-sellsite",
        label: "Code",
      },
    ],
  },
  {
    title: "Admin Dashboard",
    description:
      "The Admin Dashboard is a modern, responsive, and feature-rich web application designed for efficient management and visualization of data. Built with React, Tailwind CSS, and Recharts, this project provides a seamless user experience with an intuitive and sleek design.",
    tags: ["React", "Recharts", "Tailwind"],
    links: [
      {
        href: "https://github.com/turbomerr/admin-dashboard",
        label: "Code",
      },
    ],
  },
  {
    title: "Chat App Server",
    description:
      "The Chat App Server is a Node.js and Express-based backend application that powers a real-time chat platform. It handles user authentication, message management, and database operations, ensuring fast and secure communication between users. Built with scalability and maintainability in mind, it serves as the foundation for a modern chat application.",
    tags: ["Node.js", "Express", "MongoDB"],
    links: [
      {
        href: "https://github.com/turbomerr/chat-app-server",
        label: "Code",
      },
    ],
  },
  {
    title: "PostgreSQL Store",
    description:
      "A simple store app showcasing CRUD operations on PostgreSQL, built with Node.js/Express and Prisma, and deployed on Render. The goal is to practice relational schema design, migrations, and production deployment.",
    tags: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "NeonDB",
      "React",
      "Tailwind",
      "Vercel",
    ],
    links: [
      {
        href: "https://posgresql-store.onrender.com/",
        label: "Demo",
      },
      {
        href: "https://github.com/turbomerr/pern-store",
        label: "Code",
      },
    ],
  },
  {
    title: "Product Store",
    description:
      "MERN product management app with product CRUD. React + Chakra UI on the frontend, Node.js/Express API with MongoDB on the backend.",
    tags: ["React", "ChakraUI", "Node.js", "Express", "MongoDB"],
    links: [
      {
        href: "https://github.com/turbomerr/StoreProduct",
        label: "Code",
      },
    ],
  },
  {
    title: "Job Bew",
    description:
      "Job Posting Website — A modern web application built with Next.js (TypeScript) for managing and displaying job listings. The project uses Prisma for database management, Tailwind CSS and shadcn/ui for a consistent, reusable, and responsive UI design. It’s structured for scalability and production readiness with proper configuration and developer tooling.",
    tags: ["Next.js", "Prisma", "Tailwind", "PostgreSQL"],
    links: [{ href: "https://github.com/turbomerr/job-posting-website", label: "Code" }],
  },
] as const;

const skills = [
  { name: "Swift / SwiftUI", icon: "simple-icons:swift" },
  { name: "Xcode", icon: "simple-icons:xcode" },
  { name: "TypeScript", icon: "simple-icons:typescript" },
  { name: "JavaScript", icon: "simple-icons:javascript" },
  { name: "Tailwind", icon: "simple-icons:tailwindcss" },
  { name: "Next.js", icon: "simple-icons:nextdotjs" },
  { name: "React", icon: "simple-icons:react" },
  { name: "Node.js", icon: "simple-icons:nodedotjs" },
  { name: "Express", icon: "simple-icons:express" },
  { name: "MongoDB", icon: "simple-icons:mongodb" },
  { name: "PostgreSQL", icon: "simple-icons:postgresql" },
  { name: "Prisma", icon: "simple-icons:prisma" },
  { name: "Docker", icon: "simple-icons:docker" },
  { name: "Git", icon: "simple-icons:git" },
  { name: "OpenAI API", icon: "simple-icons:openai" },
  { name: "Figma", icon: "simple-icons:figma" },
] as const;

function DevChecks() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") return;

    const ids = ["home", "about", "projects", "skills", "contact"];
    ids.forEach((id) => {
      console.assert(!!document.getElementById(id), `❌ Missing section #${id}`);
    });

    console.assert(
      document.querySelectorAll('section[data-anim="section"]').length >= ids.length,
      "❌ Motion not attached to all sections"
    );

    console.assert(
      !!document.querySelector('[data-testid="nav-contact"]'),
      "❌ Contact nav button missing"
    );

    const root = document.documentElement;
    const before = root.classList.contains("dark");
    root.classList.toggle("dark");
    console.assert(root.classList.contains("dark") !== before, "❌ Theme did not toggle");
    root.classList.toggle("dark");
    console.assert(root.classList.contains("dark") === before, "❌ Theme did not revert");

    console.log("✅ Dev checks passed");
  }, []);
  return null;
}

export default function Page() {
  const [focusKey, setFocusKey] = useState<string>("");
  const [sheetOpen, setSheetOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", `#${id}`);
    setFocusKey(id);
  };



  return (
    <LocalThemeProvider>
      <DevChecks />
      <AnimatePresence>
        <motion.div
          key="page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease }}
          className="min-h-screen bg-background text-foreground"
        >
          <header className="fixed left-0 top-0 z-50 w-full border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/70">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
              <button
                onClick={() => scrollTo("home")}
                className="flex items-center gap-2 font-semibold"
                aria-label="Go to home"
              >
                <Code2 className="h-5 w-5" />
                <span>Turbomerr.dev</span>
              </button>

              <div className="hidden md:block">
                <NavigationMenu>
                  <NavigationMenuList>
                    {nav.map((n) => (
                      <NavigationMenuItem key={n.id}>
                        <NavigationMenuLink asChild>
                          <button className="px-3 py-2 text-sm" onClick={() => scrollTo(n.id)}>
                            {n.label}
                          </button>
                        </NavigationMenuLink>
                      </NavigationMenuItem>
                    ))}
                  </NavigationMenuList>
                </NavigationMenu>
              </div>

              <div className="flex items-center gap-2">
                <ModeToggle />
                <Button size="sm" onClick={() => scrollTo("contact")} data-testid="nav-contact">
                  Contact <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu">
                      <span aria-hidden>≡</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="right" className="w-64">
                    <nav className="mt-6 grid gap-1">
                      {nav.map((n) => (
                        <SheetClose asChild key={n.id}>
                          <Button
                            variant="ghost"
                            className="justify-start"
                            onClick={() => scrollTo(n.id)}
                          >
                            {n.label}
                          </Button>
                        </SheetClose>
                      ))}
                    </nav>
                  </SheetContent>
                </Sheet>
              </div>
            </div>
          </header>

          <main className="mx-auto max-w-6xl px-4 pt-28 md:pt-32">
            <Section id="home" focusKey={focusKey} className="py-16 md:py-24">
              <div className="grid items-center gap-10 md:grid-cols-5">
                <motion.div className="md:col-span-3" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>
                  <motion.h1 className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl" variants={fadeInUp}>
                    Hey, I’m <span className="text-primary">Omer Gokbakar</span> —
                    <br className="hidden md:block" /> building iOS apps and modern web experiences
                  </motion.h1>
                  <motion.p className="mt-4 max-w-prose text-muted-foreground" variants={fadeInUp}>
                    Computer Science student in Germany who ships real products: Yudum, my SwiftUI water tracker on the App Store, and Deutsch Wall, a full-stack German learning platform. Clear UI, secure data, zero drama.
                  </motion.p>
                  <motion.div className="mt-6 flex flex-wrap items-center gap-3" variants={fadeInUp}>
                    <Button onClick={() => scrollTo("projects")}>
                      View Projects <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                    <Button variant="outline" asChild>
                      <a href="/Omer_Gokbakar_CV_English.pdf" download>
                        Download CV <Download className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                    <div className="ml-1 flex items-center gap-2">
                      {socials.map((s) => (
                        <Button key={s.label} variant="outline" size="icon" aria-label={s.label} data-testid={`social-${s.label.toLowerCase()}`} asChild>
                          <Link href={s.href} target="_blank" rel="noreferrer">
                            <s.icon className="h-5 w-5" />
                          </Link>
                        </Button>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>

                {/* <motion.div className="md:col-span-2" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>
                  <Card className="mx-auto h-60 w-60 overflow-hidden">
                    <CardContent className="p-0">
                      <Avatar className="h-60 w-60 rounded-none">
                        <AvatarImage src="/omer-foto.JPG" alt="Portrait" />
                        <AvatarFallback>YN</AvatarFallback>
                      </Avatar>
                    </CardContent>
                  </Card>
                </motion.div> */}
              </div>
            </Section>

            <Separator />

            <Section id="about" focusKey={focusKey} className="py-16">
              <div className="grid gap-8 md:grid-cols-3">
                <motion.div className="md:col-span-1" variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>
                  <h2 className="flex items-center gap-2 text-2xl font-semibold">
                    <Sparkles className="h-6 w-6" /> About
                  </h2>
                </motion.div>
                <motion.div className="md:col-span-2 max-w-prose leading-relaxed space-y-4 text-muted-foreground" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>
                  <motion.p variants={fadeInUp}>
                    I’m Omer, a Computer Science (B.Sc.) student at the University of Wuppertal. I’ve been living in Germany for four years, and I like building products that people actually use — from the first sketch to the release.
                  </motion.p>
                  <motion.p variants={fadeInUp}>
                    On iOS, I built and shipped Yudum, a SwiftUI water tracker with widgets, Dynamic Island, Siri and Apple Health integration. On the web, I built Deutsch Wall, a German learning platform with React, Node.js, PostgreSQL and AI-powered feedback.
                  </motion.p>
                  <motion.p variants={fadeInUp}>
                    From interface to database, I build the whole path—usable UIs, secure endpoints, and truthful data—optimized for clarity, performance, and long-term maintainability. I speak Turkish, German and English, and I’m open to working student positions and internships in software and app development.
                  </motion.p>
                </motion.div>
              </div>
            </Section>


            <Separator />

            {/* <Section id="experience" focusKey={focusKey} className="py-16">
              <div className="mb-8 flex items-center gap-2">
                <Briefcase className="h-6 w-6" />
                <h2 className="text-2xl font-semibold">Experience</h2>
              </div>
              <div className="grid gap-6">
                {experiences.map((e) => (
                  <motion.div key={e.role} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }}>
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-lg">{e.role} · {e.company}</CardTitle>
                        <CardDescription>{e.period}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{e.desc}</p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {e.tech.map((t) => (
                            <Badge key={t} variant="secondary">{t}</Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </Section> */}

            <Separator />

            <Section id="projects" focusKey={focusKey} className="py-16">
              <div className="mb-8 flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Projects</h2>
                <Button asChild variant="link" className="px-0">
                  <Link href="https://github.com/turbomerr">View all on GitHub</Link>
                </Button>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {projects.map((p) => (
                  <motion.div key={p.title} variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }}>
                    <Card className="group">
                      <CardHeader>
                        <CardTitle className="text-lg leading-snug">{p.title}</CardTitle>
                        <CardDescription>{p.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="mb-4 flex flex-wrap gap-2">
                          {p.tags.map((t) => (
                            <Badge key={t} variant="outline" className="text-primary">{t}</Badge>
                          ))}
                        </div>
                        <div className="flex gap-3">
                          {p.links.map((l) => (
                            <Button key={l.href} asChild variant="outline" size="sm">
                              <Link href={l.href} target="_blank" rel="noreferrer">
                                {l.label} <ExternalLink className="ml-2 h-4 w-4" />
                              </Link>
                            </Button>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </Section>

            <Separator />

            <Section id="skills" focusKey={focusKey} className="py-16">
              <h2 className="mb-6 text-2xl font-semibold">Skills</h2>
              <motion.ul
                className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
              >
                {skills.map(({ name, icon }) => (
                  <motion.li
                    key={name}
                    variants={fadeInUp}
                    className="flex items-center gap-2 rounded-xl border px-3 py-2 bg-background/80"
                    whileHover={{ y: -2 }}
                  >
                    <Icon icon={icon} className="h-5 w-5 text-primary" aria-hidden />
                    <span className="text-sm">{name}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </Section>

            <Separator />

            <Section id="contact" focusKey={focusKey} className="py-16">
              <h2 className="mb-6 text-2xl font-semibold">Contact</h2>
              <div className="grid gap-8 md:grid-cols-2">
                <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }}>
                  <ContactSection />
                </motion.div>


                <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.2 }}>
                  <Card>
                    <CardHeader>
                      <CardTitle>Find me online</CardTitle>
                      <CardDescription>Prefer email or socials?</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                      <p>
                        Email:{" "}
                        <Link
                          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                            "turbofullstack.dev10@gmail.com"
                          )}&su=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(
                            "Hi Ömer,\n\nI saw your portfolio and..."
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium underline underline-offset-4"
                        >
                          turbofullstack.dev10@gmail.com
                        </Link>
                      </p>
                      <div className="flex gap-2">
                        {socials.map((s) => (
                          <Button key={s.label} asChild variant="outline">
                            <Link href={s.href} target="_blank" rel="noreferrer">
                              <s.icon className="mr-2 h-4 w-4" /> {s.label}
                            </Link>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </Section>
          </main>

          <footer className="border-t py-10 text-sm">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 md:flex-row">
              <p>© {new Date().getFullYear()} Turbomerr. All rights reserved.</p>
              <Button variant="outline" size="sm" onClick={() => scrollTo("home")}>Back to top</Button>
            </div>
          </footer>
        </motion.div>
      </AnimatePresence>
    </LocalThemeProvider>
  );
}
