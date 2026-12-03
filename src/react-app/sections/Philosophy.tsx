import { useLanguage } from "../i18n/context";
import { Container } from "../components/Container";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

export function Philosophy() {
  const { t } = useLanguage();
  return (
    <section id="philosophy" className="scroll-mt-24 py-16 sm:py-24">
      <Container>
        <SectionHeading
          index={t.philosophy.index}
          title={t.philosophy.title}
          lead={t.philosophy.lead}
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {t.philosophy.principles.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.04}>
              <article className="panel h-full p-6 sm:p-7">
                <p className="font-mono text-sm text-accent">{item.number}</p>
                <h3 className="display mt-4 text-[1.7rem]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
