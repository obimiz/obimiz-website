import Link from 'next/link';
import {
  ArrowRight,
  Boxes,
  Briefcase,
  Calculator,
  CalendarClock,
  ClipboardCheck,
  Globe,
  ShieldCheck,
  Store,
  Tags,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import { Container, Section, SectionHeading } from '@/components/shared';
import { Badge, Button, Card } from '@/components/ui';
import { KIBROO_MODULES } from '@/content';
import type { KibrooModule } from '@/types/content';

const KIBROO_ICONS: Record<KibrooModule['iconName'], LucideIcon> = {
  store: Store,
  boxes: Boxes,
  calculator: Calculator,
  globe: Globe,
  truck: Truck,
  'clipboard-check': ClipboardCheck,
  briefcase: Briefcase,
  tags: Tags,
  'calendar-clock': CalendarClock,
  'shield-check': ShieldCheck,
};

export function KibrooShowcaseSection() {
  return (
    <Section id="kibroo" surface="navy" spacing="lg" bordered="both" className="surface-grid-navy">
      <Container className="flex flex-col gap-12">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="Flagship SaaS Product"
              title="Kibroo — Integrated Business Management SaaS"
              description="Built by Obimiz to unify daily commercial operations across branches and warehouses — bringing retail, inventory, accounting, online storefronts, suppliers, stock taking, job costing, price levels, trading-day controls, and staff access into one disciplined system."
              tone="inverse"
            />
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            <div className="flex flex-wrap gap-2">
              <Badge variant="inverse">5 Businesses Onboarded</Badge>
              <Badge variant="inverse">9+ Branches</Badge>
              <Badge variant="inverse">1 Warehouse</Badge>
            </div>
            <Button asChild variant="inverse" size="lg" className="w-full sm:w-auto">
              <Link href="/contact/">
                Request a Kibroo Demo
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {KIBROO_MODULES.map((module) => {
            const Icon = KIBROO_ICONS[module.iconName];

            return (
              <Card
                key={module.name}
                variant="navy"
                padding="sm"
                className="hover:bg-brand-navy-elevated gap-3 transition-colors hover:border-blue-400/40"
              >
                <div className="flex size-9 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/15 text-blue-300">
                  <Icon className="size-4.5" aria-hidden="true" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-display text-sm font-semibold text-white">{module.name}</h3>
                  <p className="text-brand-navy-muted text-xs leading-relaxed">
                    {module.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
