import { Link } from 'react-router-dom'
import { ArrowUpRight, Code2, Cpu, Database, Layers } from 'lucide-react'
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
  return (
    <div className="min-h-screen bg-[#090d12] text-white selection:bg-[#34e08a] selection:text-[#090d12]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 py-16 lg:py-24">
        {/* Subtle diagonal geometric background accent matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-b from-[#0f1722] to-transparent opacity-80"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Bold Display Typography & CTAs */}
          <div className="lg:col-span-7">
            <h1 className="text-4xl font-black uppercase leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m Ananthu!
              <span className="mt-1 block">
                Fullstack{' '}
                <span className="italic text-[#34e08a]">Developer</span>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              I architect end-to-end web applications with{' '}
              <span className="font-medium text-slate-200">React</span> and{' '}
              <span className="font-medium text-slate-200">Django</span>, and
              build autonomous{' '}
              <span className="font-medium text-slate-200">Agentic AI</span>{' '}
              workflows that solve real-world problems.
            </p>

            {/* Primary & Secondary CTAs */}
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

          {/* Right Column: Signature Hexagonal Framed Portrait */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative h-80 w-80 sm:h-96 sm:w-96">
              {/* Outer broken mint hexagon ring */}
              <svg
                viewBox="0 0 400 400"
                className="h-full w-full drop-shadow-[0_0_25px_rgba(52,224,138,0.18)]"
                fill="none"
              >
                <defs>
                  <clipPath id="hexClip">
                    <polygon points="200,34 348,118 348,282 200,366 52,282 52,118" />
                  </clipPath>
                </defs>

                {/* Top Mint Arc */}
                <path
                  d="M 38 185 L 38 108 L 200 16 L 362 108 L 362 185"
                  stroke="#34e08a"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Bottom Mint Arc */}
                <path
                  d="M 38 215 L 38 292 L 200 384 L 362 292 L 362 215"
                  stroke="#34e08a"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Clipped Profile Image */}
                <image
                  href={profile}
                  x="44"
                  y="28"
                  width="312"
                  height="344"
                  preserveAspectRatio="xMidYMid slice"
                  clipPath="url(#hexClip)"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Split Section: About + Categorized Tech Stack */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left 5 Columns: About Me */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#34e08a]">
              About Me
            </p>
            <h2 className="mt-2 text-3xl font-black uppercase tracking-tight text-white">
              Building Products From{' '}
              <span className="text-[#34e08a]">Zero to Deploy</span>
            </h2>
            <p className="mt-5 leading-relaxed text-slate-400">
              I&apos;m a Python fullstack developer focused on turning ideas into
              fast, reliable software. From designing RESTful APIs and
              relational schemas to crafting responsive React interfaces and
              agentic AI workflows, I enjoy owning the entire stack.
            </p>

            {/* Quick Highlight Cards */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-sm border border-white/10 bg-[#0f1620] p-4">
                <span className="block text-2xl font-black text-[#34e08a]">
                  5+
                </span>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Full-Stack Apps
                </span>
              </div>
              <div className="rounded-sm border border-white/10 bg-[#0f1620] p-4">
                <span className="block text-2xl font-black text-[#34e08a]">
                  AI + Web
                </span>
                <span className="mt-1 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Core Focus
                </span>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Structured Skill Matrix */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#34e08a]">
                  Technical Arsenal
                </p>
                <h3 className="mt-1 text-2xl font-black uppercase tracking-tight text-white">
                  Skills &amp; Technologies
                </h3>
              </div>
              <Layers className="hidden text-[#34e08a]/50 sm:block" size={28} />
            </div>

            <div className="space-y-4">
              {skillGroups.map(({ category, icon: Icon, items }) => (
                <div
                  key={category}
                  className="rounded-sm border border-white/10 bg-[#0f1620] p-5 transition hover:border-[#34e08a]/50"
                >
                  <div className="mb-3.5 flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-[#34e08a]/15 text-[#34e08a]">
                      <Icon size={16} />
                    </span>
                    <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-200">
                      {category}
                    </h4>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-sm border border-white/10 bg-[#090d12] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-slate-300 transition hover:border-[#34e08a] hover:text-[#34e08a]"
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
