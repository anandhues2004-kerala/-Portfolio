import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { Mail, ArrowUp } from 'lucide-react'

const socials = [
  { label: 'GitHub', href: 'https://github.com/anandhues2004-kerala', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ananthu-es-a04896282/', icon: FaLinkedin },
  { label: 'Email', href: 'mailto:anandhues2004@gmail.com', icon: Mail },
]

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/10 bg-[#090d12] text-white">
      {/* Mint accent line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#34e08a]/60 to-transparent" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 py-12 md:flex-row md:justify-between">
        {/* Brand */}
        <div className="flex flex-col items-center gap-3 text-center md:flex-row md:text-left">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-[#34e08a] text-sm font-black tracking-tighter text-[#090d12]">
            AE
          </span>
          <div>
            <h2 className="text-lg font-extrabold uppercase tracking-[0.14em] text-white">
              Ananthu ES
            </h2>
            <p className="mt-0.5 text-sm text-slate-400">
              Python Fullstack Developer · React &amp; Django
            </p>
          </div>
        </div>

        {/* Socials */}
        <ul className="flex items-center gap-3">
          {socials.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer noopener"
                aria-label={label}
                title={label}
                className="group flex h-11 w-11 items-center justify-center rounded-sm border border-white/10 bg-[#0f1620] text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-[#34e08a] hover:bg-[#34e08a] hover:text-[#090d12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34e08a]"
              >
                <Icon size={18} className="transition-transform group-hover:scale-110" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 bg-[#070a0e]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs tracking-wide text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} Ananthu ES. All rights reserved.</p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex cursor-pointer items-center gap-2 font-semibold uppercase tracking-[0.14em] text-slate-300 transition hover:text-[#34e08a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34e08a] rounded"
          >
            Back to top
            <span className="flex h-6 w-6 items-center justify-center rounded-sm bg-white/5 text-[#34e08a] transition-colors group-hover:bg-[#34e08a] group-hover:text-[#090d12]">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
