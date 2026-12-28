import { m } from 'framer-motion';
import { tools } from '../content';
import { Card, Pill, Section, revealGroup } from '../components/Section';

export function Tools() {
  return (
    <Section id="tools" kicker={tools.kicker} title={tools.title} intro={tools.intro}>
      <m.ul variants={revealGroup} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {tools.items.map((t) => (
          <Card key={t.href} as="li" className="p-0 md:p-0">
            <a href={t.href} className="flex h-full cursor-pointer flex-col gap-4 p-6 md:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="text-3xl" aria-hidden>
                  {t.emoji}
                </span>
                <span className="font-mono text-xs text-primary transition-transform duration-300 group-hover:translate-x-1">Open →</span>
              </div>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em]">{t.name}</h3>
              <p className="text-pretty leading-relaxed text-muted-foreground">{t.blurb}</p>
              <div className="mt-auto flex flex-wrap gap-2">
                {t.tags.map((g, i) => (
                  <Pill key={g} live={i === 0}>
                    {g}
                  </Pill>
                ))}
              </div>
            </a>
          </Card>
        ))}
      </m.ul>
    </Section>
  );
}
