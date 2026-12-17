import { SectionHeading } from '@/components/ui/SectionHeading';
import { engagementNotes, processSteps } from '@/lib/site-config';

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative bg-obsidian-900 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="how-title"
          eyebrow="How It Works"
          align="center"
          title={
            <>
              A clear, four-step <span className="italic text-gold-400">engagement.</span>
            </>
          }
          intro="Structured from the first conversation to the final report — so you always know what is in scope and what happened on your behalf."
        />

        <ol className="relative mt-20 grid gap-12 lg:grid-cols-4 lg:gap-8">
          {/* Connecting line: vertical on mobile, horizontal on desktop */}
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-gradient-to-b from-gold-500/70 via-gold-500/30 to-transparent lg:bottom-auto lg:left-[12.5%] lg:right-[12.5%] lg:top-[1.6rem] lg:h-px lg:w-auto lg:bg-gradient-to-r lg:from-gold-500/70 lg:via-gold-500/40 lg:to-gold-500/70"
          />
          {processSteps.map((step, i) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[3.2rem_1fr] gap-5 lg:grid-cols-1 lg:justify-items-center lg:text-center"
              data-reveal
              style={{ ['--reveal-delay' as string]: `${i * 110}ms` }}
            >
              <span className="relative z-10 grid size-[3.2rem] place-items-center rounded-full border border-gold-500 bg-obsidian-900 font-display text-xl font-semibold text-ivory-50 shadow-[0_0_0_6px_#161412]">
                {i + 1}
              </span>
              <div>
                <p className="eyebrow text-[0.65rem] text-gold-400">Step {i + 1}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-tight text-ivory-50">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist lg:mx-auto lg:max-w-[16rem]">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <aside
          aria-labelledby="terms-title"
          className="mx-auto mt-24 max-w-5xl rounded-2xl border border-ivory-50/10 bg-obsidian-950 p-8 sm:p-10"
          data-reveal
        >
          <h3 id="terms-title" className="font-display text-2xl font-semibold text-ivory-50">
            Engagement terms at a glance
          </h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {engagementNotes.map(note => (
              <li key={note} className="flex gap-3 text-sm leading-relaxed text-mist">
                <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-gold-400">
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {note}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
