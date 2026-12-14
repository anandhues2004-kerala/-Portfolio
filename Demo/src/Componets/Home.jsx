import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Code2, Cpu, Database, Layers, Sparkles } from 'lucide-react'
import profile from '../images/profile.jpg'

const skillGroups = [
  {
    category: 'Backend & AI',
    icon: Cpu,
    items: ['Python', 'Django', 'Django REST Framework', 'Agentic AI'],
  },
  {
    category: 'Frontend',
    icon: Code2,
    items: ['React', 'JavaScript', 'Tailwind CSS', 'CSS'],
  },
  {
    category: 'Databases',
    icon: Database,
    items: ['PostgreSQL', 'MySQL', 'MongoDB'],
  },
]

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const visibleSkillGroups =
    selectedCategory === 'All'
      ? skillGroups
      : skillGroups.filter((group) => group.category === selectedCategory)

  return (
    <div className="min-h-screen bg-[#090d12] text-white selection:bg-[#34e08a] selection:text-[#090d12]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 px-5 py-8 sm:px-6 lg:py-24">
        {/* Subtle diagonal geometric background accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-b from-[#0f1722] to-transparent opacity-80"
        />

        <div className="relative mx-auto max-w-6xl">
          {/* Mobile Hero: Crisp Left Name/Role + Right Hexagonal Portrait */}
          <div className="lg:hidden">
            <div className="flex items-center justify-between gap-4 sm:gap-8">
              {/* Left: ANANTHU / FULLSTACK / fullstack */}
              <div className="min-w-0 flex-1 border-l-2 border-[#34e08a] pl-3.5">
                <div className="mb-2 inline-flex items-center gap-1.5 rounded-sm border border-[#34e08a]/30 bg-[#34e08a]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#34e08a]">
                  <Sparkles size={11} className="shrink-0" />
                  <span className="truncate">React · Django · AI</span>
                </div>

                <h1 className="leading-[1.06] tracking-tight text-white">
                  <span className="block text-2xl font-black uppercase sm:text-4xl">
                    Ananthu
                  </span>
                  <span className="mt-0.5 block text-lg font-black uppercase text-[#34e08a] sm:text-2xl">
                    FULLSTACK
                  </span>
                  <span className="mt-0.5 block text-sm font-medium lowercase text-slate-300 sm:text-lg">
                    fullstack
                  </span>
                </h1>
              </div>

              {/* Right: Hexagonal Photo */}
              <div className="shrink-0">
                <div className="relative h-32 w-32 sm:h-44 sm:w-44">
                  <div
                    aria-hidden="true"
                    className="absolute inset-2 rounded-full bg-[#34e08a]/20 blur-xl"
                  />
                  <svg
                    viewBox="0 0 400 400"
                    shapeRendering="geometricPrecision"
                    className="relative h-full w-full drop-shadow-[0_0_20px_rgba(52,224,138,0.18)]"
                    fill="none"
                  >
                    <defs>
                      <clipPath id="hexClipMobile">
                        <polygon points="200,34 348,118 348,282 200,366 52,282 52,118" />
                      </clipPath>
                    </defs>

                    <path
                      d="M 38 185 L 38 108 L 200 16 L 362 108 L 362 185"
                      stroke="#34e08a"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 38 215 L 38 292 L 200 384 L 362 292 L 362 215"
                      stroke="#34e08a"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <image
                      href={profile}
                      x="44"
                      y="28"
                      width="312"
                      height="344"
                      preserveAspectRatio="xMidYMid slice"
                      clipPath="url(#hexClipMobile)"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop/Laptop Hero (Unchanged) */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-sm border border-[#34e08a]/25 bg-[#34e08a]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#34e08a]">
                <Sparkles size={13} />
                <span>React · Django · Agentic AI</span>
              </div>

              <h1 className="text-6xl font-black uppercase leading-[1.06] tracking-tight text-white">
                Hi, I&apos;m Ananthu!
                <span className="mt-1 block">
                  Fullstack{' '}
                  <span className="italic text-[#34e08a]">Developer</span>
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
                I architect end-to-end web applications with{' '}
                <span className="font-medium text-slate-200">React</span> and{' '}
                <span className="font-medium text-slate-200">Django</span>, and
                build autonomous{' '}
                <span className="font-medium text-slate-200">Agentic AI</span>{' '}
                workflows that solve real-world problems.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-2 rounded-sm bg-[#34e08a] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#090d12] transition hover:bg-[#28c979] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34e08a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d12]"
                >
                  Explore Projects
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-[#0f1620] px-7 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white transition hover:border-[#34e08a] hover:text-[#34e08a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34e08a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090d12]"
                >
                  Contact Me
                </Link>
              </div>
            </div>

            <div className="flex justify-end lg:col-span-5">
              <div className="relative h-96 w-96">
                <div
                  aria-hidden="true"
                  className="absolute inset-6 rounded-full bg-[#34e08a]/15 blur-2xl"
                />
                <svg
                  viewBox="0 0 400 400"
                  shapeRendering="geometricPrecision"
                  className="relative h-full w-full drop-shadow-[0_0_25px_rgba(52,224,138,0.18)]"
                  fill="none"
                >
                  <defs>
                    <clipPath id="hexClipDesktop">
                      <polygon points="200,34 348,118 348,282 200,366 52,282 52,118" />
                    </clipPath>
                  </defs>

                  <path
                    d="M 38 185 L 38 108 L 200 16 L 362 108 L 362 185"
                    stroke="#34e08a"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 38 215 L 38 292 L 200 384 L 362 292 L 362 215"
                    stroke="#34e08a"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <image
                    href={profile}
                    x="44"
                    y="28"
                    width="312"
                    height="344"
                    preserveAspectRatio="xMidYMid slice"
                    clipPath="url(#hexClipDesktop)"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Split Section: About + Categorized Tech Stack */}
      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 lg:py-20">
        <div className="grid gap-9 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left 5 Columns: About Me */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#34e08a]">
              About Me
            </p>
            <h2 className="mt-2 text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
              Building Products From{' '}
              <span className="text-[#34e08a]">Zero to Deploy</span>
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-slate-400 sm:mt-5 sm:text-base">
              I&apos;m a Python fullstack developer focused on turning ideas into
              fast, reliable software. From designing RESTful APIs and
              relational schemas to crafting responsive React interfaces and
              agentic AI workflows, I enjoy owning the entire stack.
            </p>

            {/* Quick Highlight Cards */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4">
              <div className="rounded-sm border border-[#34e08a]/25 bg-[#0f1620] p-3.5 sm:p-4">
                <span className="block text-xl font-black text-[#34e08a] sm:text-2xl">
                  5+
                </span>
                <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Full-Stack Apps
                </span>
              </div>
              <div className="rounded-sm border border-white/10 bg-[#0f1620] p-3.5 sm:p-4">
                <span className="block text-xl font-black text-[#34e08a] sm:text-2xl">
                  AI + Web
                </span>
                <span className="mt-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Core Focus
                </span>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Structured Skill Matrix */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between sm:mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#34e08a]">
                  Technical Arsenal
                </p>
                <h3 className="mt-1 text-xl font-black uppercase tracking-tight text-white sm:text-2xl">
                  Skills &amp; Technologies
                </h3>
              </div>
              <Layers className="hidden text-[#34e08a]/50 sm:block" size={28} />
            </div>

            {/* Mobile-only category filter tabs */}
            <div className="mb-4 flex gap-2 overflow-x-auto pb-1 lg:hidden">
              {['All', ...skillGroups.map((g) => g.category)].map((tab) => {
                const active = selectedCategory === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedCategory(tab)}
                    className={`shrink-0 rounded-sm border px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] transition ${
                      active
                        ? 'border-[#34e08a] bg-[#34e08a] text-[#090d12]'
                        : 'border-white/10 bg-[#0f1620] text-slate-300 hover:border-[#34e08a]/50'
                    }`}
                  >
                    {tab}
                  </button>
                )
              })}
            </div>

            <div className="space-y-3.5 sm:space-y-4">
              {visibleSkillGroups.map(({ category, icon: Icon, items }) => (
                <div
                  key={category}
                  className="rounded-sm border border-white/10 bg-[#0f1620] p-4 transition hover:border-[#34e08a]/50 sm:p-5"
                >
                  <div className="mb-3 flex items-center gap-2.5 sm:mb-3.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#34e08a]/15 text-[#34e08a]">
                      <Icon size={16} />
                    </span>
                    <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-200">
                      {category}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:gap-2.5">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-sm border border-white/10 bg-[#090d12] px-3 py-1.5 text-xs font-semibold tracking-wide text-slate-300 transition hover:border-[#34e08a] hover:text-[#34e08a] sm:px-3.5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
