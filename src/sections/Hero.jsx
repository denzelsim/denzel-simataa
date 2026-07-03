import { Download } from 'lucide-react'
import heroVisual from '../assets/hero.png'
import { SOCIAL_LINKS } from '../constants/data'

function Hero() {
  return (
    <section id="home" className="flex min-h-[calc(100vh-var(--navbar-height))] flex-col">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pt-4 pb-6 md:px-16 md:pt-6 md:pb-8">
        <div className="flex flex-1 flex-col items-center gap-10 md:flex-row md:items-center md:gap-12">
          <div className="max-w-2xl flex-1">
            <p className="mb-6 text-base font-medium tracking-widest text-foreground/50 md:text-lg">
              Hello! I'm Denzel Simataa
            </p>

            <h1 className="mb-6 text-[clamp(2.4rem,6.5vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight text-foreground">
              Software Engineer based in Namibia.
            </h1>

            <p className="mb-12 max-w-lg text-lg leading-relaxed text-foreground/55 md:text-xl">
              I build clean web apps and turn data into useful insights.
            </p>

            <div className="flex flex-wrap items-center gap-7">
              <a
                href="/Denzel%20Simataa%20Resume.pdf"
                download
                className="inline-flex items-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 text-base font-semibold text-background transition-colors hover:opacity-90"
              >
                <Download size={17} />
                Download CV
              </a>
              {/*
              <div className="flex items-center gap-4">
                {SOCIAL_LINKS.map(({ mark, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground/60 transition-colors hover:border-foreground hover:text-foreground"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider">{mark}</span>
                  </a>
                ))}
              </div>
              */}
            </div>
          </div>

          <div className="relative mx-auto h-[clamp(360px,48vw,600px)] w-[clamp(280px,38vw,480px)] flex-shrink-0">
            <div className="absolute bottom-0 left-1/2 h-[clamp(280px,38vw,480px)] w-[clamp(280px,38vw,480px)] -translate-x-1/2 rounded-full bg-foreground/5" />

            <img
              src={heroVisual}
              alt="Denzel Simataa - Software Engineer"
              className="relative z-10 mx-auto h-full w-auto object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero