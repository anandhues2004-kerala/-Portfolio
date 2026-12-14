import React from 'react'
import { GraduationCap, Calendar, MapPin } from 'lucide-react'

const educationList = [
  {
    title: 'Diploma in Python Fullstack',
    institution: 'Unique Occasico Tech, Kochi',
    period: 'Sep 2025 – Jun 2026',
    highlight: true,
  },
  {
    title: 'BCA (Bachelor of Computer Applications)',
    institution: 'Mount Carmel College, Karukadom, Kothamangalam',
    period: '2022 – 2025',
  },
  {
    title: 'Higher Secondary (Plus Two), Biology',
    institution: "St John's Higher Secondary School, Kavalangad",
    period: '2020 – 2022',
  },
  {
    title: 'SSLC (10th)',
    institution: 'Little Flower High School, Onnukal',
    period: 'Passed out 2020',
  },
]

const Education = () => {
  return (
    <section
      id="education"
      className="min-h-screen bg-[#090d12] px-6 py-16 text-white selection:bg-[#34e08a] selection:text-[#090d12] lg:py-24"
    >
      <div className="mx-auto max-w-4xl">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <h1 className="text-3xl font-black uppercase tracking-tight text-white sm:text-5xl">
            Academic Background
          </h1>
          <div className="hidden items-center gap-2 rounded-sm border border-white/10 bg-[#0f1620] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400 sm:flex">
            <GraduationCap size={16} className="text-[#34e08a]" />
            <span>Qualifications &amp; Training</span>
          </div>
        </div>

        {/* Timeline List */}
        <ol className="relative space-y-6 border-l-2 border-white/10 pl-6 sm:pl-8">
          {educationList.map((item) => (
            <li key={item.title} className="group relative">
              {/* Timeline Node */}
              <span
                className={`absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[41px] ${
                  item.highlight
                    ? 'border-[#34e08a] bg-[#090d12] shadow-[0_0_12px_rgba(52,224,138,0.6)]'
                    : 'border-white/30 bg-[#090d12] transition-colors group-hover:border-[#34e08a]'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    item.highlight
                      ? 'bg-[#34e08a]'
                      : 'bg-slate-500 transition-colors group-hover:bg-[#34e08a]'
                  }`}
                />
              </span>

              {/* Education Card */}
              <div className="rounded-sm border border-white/10 bg-[#0f1620] p-6 transition duration-200 hover:-translate-y-0.5 hover:border-[#34e08a]/50">
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <h2 className="text-lg font-extrabold tracking-tight text-white transition-colors group-hover:text-[#34e08a] sm:text-xl">
                    {item.title}
                  </h2>

                  <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-sm border border-[#34e08a]/30 bg-[#34e08a]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#34e08a]">
                    <Calendar size={12} />
                    {item.period}
                  </span>
                </div>

                <p className="mt-3 flex items-center gap-2 text-sm text-slate-400">
                  <MapPin size={15} className="shrink-0 text-[#34e08a]/80" />
                  <span>{item.institution}</span>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Education
