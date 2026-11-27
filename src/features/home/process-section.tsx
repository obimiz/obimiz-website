import { Container, Section, SectionHeading } from '@/components/shared';
import { Card } from '@/components/ui';
import { DEVELOPMENT_PROCESS } from '@/content';

export function ProcessSection() {
  return (
    <Section surface="white" spacing="md" bordered="bottom">
      <Container className="flex flex-col gap-10">
        <SectionHeading
          eyebrow="Development Process"
          title="A clear, structured path from discovery to launch"
          description="Every engagement follows a disciplined engineering sequence so stakeholders have visibility at each milestone."
        />

        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {DEVELOPMENT_PROCESS.map((item) => (
            <li key={item.step} className="list-none">
              <Card variant="default" padding="sm" className="h-full gap-3 bg-white">
                <span className="border-brand-blue-border bg-brand-blue-soft text-brand-blue inline-flex w-fit items-center rounded-md border px-2.5 py-1 font-mono text-xs font-semibold">
                  {item.step}
                </span>
                <h3 className="font-display text-brand-navy text-base leading-snug font-semibold">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{item.description}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
