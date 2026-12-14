import React from 'react'
import { ArrowUpRight, FolderGit2, CheckCircle2 } from 'lucide-react'

const projects = [
  {
    title: 'Air Booking System',
    status: 'Completed',
    summary:
      'A full-stack flight reservation web application where users can search available flights, select seats, and book tickets online. Built with a React frontend and a Django REST API backend to handle flight schedules, passenger details, and booking management.',
    features: [
      'Search flights by origin, destination, and travel date',
      'Interactive seat selection and passenger details form',
      'User authentication and booking history dashboard',
      'Admin panel to manage airlines, routes, and flight schedules',
    ],
    stack: ['React', 'JavaScript', 'Python', 'Django', 'REST API', 'Tailwind CSS'],
    github: 'https://github.com/anandhues2004-kerala/Air-line-booking',
  },
  {
    title: 'Django AI Employee',
    status: 'Completed',
    summary:
      'An agentic AI that handles customer service on its own, without a human agent. It is built to answer customers and complete service tasks automatically.',
    features: [
      'Fully automated customer support',
      'Agentic AI workflow',
      'Automated service task execution',
    ],
    stack: ['Python', 'Django', 'Tailwind CSS', 'MySQL', 'Agentic AI'],
    github: 'https://github.com/anandhues2004-kerala/django_ai_employees',
  },
  {
    title: 'Stock Prediction Portal',
    status: 'Completed',
    summary:
      'A full-stack stock prediction web app built with React, Django REST Framework, and machine learning. It collects historical stock data, cleans it with Pandas and NumPy, engineers features such as moving averages, and trains an ML model to forecast future closing prices. Users log in securely with JWT authentication and a token-refresh interceptor, enter a stock ticker, and view predicted vs. actual price charts served through a Django API.',
    features: [
      'JWT authentication with automatic token-refresh interceptor',
      'Historical stock data collection and cleaning (Pandas, NumPy)',
      'Feature engineering with moving averages',
      'ML model forecasting future closing prices',
      'Ticker search with predicted vs. actual price charts',
    ],
    stack: ['React', 'JavaScript', 'Python', 'Django REST Framework', 'JWT', 'Pandas', 'NumPy', 'Scikit-learn'],
    github: 'https://github.com/anandhues2004-kerala/Stock-prediction-portal',
  },
  {
    title: 'MovieDatas',
    status: 'Completed',
    summary:
      'A movie website where users can browse, search, add, update and delete movies. The React frontend talks to a Django REST API, so every action goes through the API.',
    features: [
      'Search movies by name',
      'Add, edit and delete movies (POST, PUT, DELETE)',
      'View the full movie list (GET)',
    ],
    stack: ['Python', 'Django', 'REST API', 'React', 'JavaScript', 'CSS'],
    github: 'https://github.com/anandhues2004-kerala/Movie_data_set',
  },
  {
    title: 'E-Commerce Website',
    status: 'Completed',
    summary:
      'An online shop where customers create an account, browse products and pay online. Admins can add and manage products.',
    features: [
      'User registration and login',
      'Add and manage products',
      'Razorpay payment integration',
      'Full shopping flow from cart to checkout',
    ],
    stack: ['Python', 'Django', 'Tailwind CSS', 'JavaScript', 'Razorpay'],
    github: 'https://github.com/anandhues2004-kerala/sports_deploy',
  },
]

const statusStyle = {
  Completed: 'border-[#34e08a]/30 bg-[#34e08a]/10 text-[#34e08a]',
  'In progress': 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  'Running · ML planned': 'border-sky-400/30 bg-sky-400/10 text-sky-300',
}

const Project = () => {
  return (
    <section className="min-h-screen bg-[#090d12] px-6 py-16 text-white selection:bg-[#34e08a] selection:text-[#090d12] lg:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#34e08a]">
              Selected Work
            </p>
            <h1 className="mt-2 text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
              My Projects
            </h1>
            <p className="mt-3 max-w-xl text-slate-400">
              Full-stack applications and AI systems built with Python, Django, and React.
            </p>
          </div>

          <div className="hidden items-center gap-2 rounded-sm border border-white/10 bg-[#0f1620] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400 sm:flex">
            <FolderGit2 size={16} className="text-[#34e08a]" />
            <span>{projects.length} Featured Repositories</span>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, index) => (
            <article
              key={p.title}
              className="group flex flex-col justify-between rounded-sm border border-white/10 bg-[#0f1620] p-6 transition duration-200 hover:-translate-y-1 hover:border-[#34e08a]/60 sm:p-7"
            >
              <div>
                {/* Top Meta Row */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold tracking-widest text-[#34e08a]/80">
                      0{index + 1}
                    </span>
                    <h2 className="mt-1 text-xl font-extrabold tracking-tight text-white transition-colors group-hover:text-[#34e08a] sm:text-2xl">
                      {p.title}
                    </h2>
                  </div>

                  <span
                    className={`shrink-0 rounded-sm border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      statusStyle[p.status] || 'border-white/15 bg-white/5 text-slate-300'
                    }`}
                  >
                    {p.status}
                  </span>
                </div>

                {/* Summary */}
                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {p.summary}
                </p>

                {/* Key Features */}
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm text-slate-300">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-[#34e08a]"
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Stack & CTA */}
              <div className="mt-6 pt-4">
                <div className="flex flex-wrap gap-2">
                  {p.stack.map((t) => (
                    <span
                      key={t}
                      className="rounded-sm border border-white/10 bg-[#090d12] px-2.5 py-1 text-xs font-semibold text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-sm bg-[#34e08a] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#090d12] transition hover:bg-[#28c979] focus:outline-none focus:ring-2 focus:ring-[#34e08a] focus:ring-offset-2 focus:ring-offset-[#0f1620]"
                >
                  View on GitHub
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Project
