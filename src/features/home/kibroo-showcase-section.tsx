import Link from 'next/link';
import {
  ArrowRight,
  Banknote,
  BarChart3,
  Boxes,
  Briefcase,
  Building2,
  Calculator,
  CalendarClock,
  ClipboardCheck,
  CreditCard,
  ExternalLink,
  Globe,
  Receipt,
  ShieldCheck,
  Store,
  Tags,
  Truck,
  UserCog,
  Wallet,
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
  'building-2': Building2,
  'credit-card': CreditCard,
  receipt: Receipt,
  'bar-chart-3': BarChart3,
  'user-cog': UserCog,
  banknote: Banknote,
  wallet: Wallet,
};

export function KibrooShowcaseSection() {
  return (
    <Section id="kibroo" surface="navy" spacing="lg" bordered="both" className="surface-grid-navy">
      <Container className="flex flex-col gap-12">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Flagship Proprietary Product"
              title="Kibroo — Integrated Business Management & Operations Platform"
              description="Live and operational with expanding ERP-style capabilities — uniting POS, inventory, accounting, storefront, suppliers, stock taking, job costing, credit & debtors, expenses, analytics, roles, branch/warehouse controls, and newly implemented payroll and staff wallet management."
              tone="inverse"
            />
          </div>

          <div className="flex flex-col items-start gap-3.5 lg:col-span-5 lg:items-end">
            <div className="flex flex-wrap gap-2">
              <Badge variant="inverse">Live &amp; Operational</Badge>
              <Badge variant="inverse">5 Businesses</Badge>
              <Badge variant="inverse">9+ Branches · 1 Warehouse</Badge>
            </div>
            <div className="flex w-full flex-wrap gap-2.5 lg:justify-end">
              <Button asChild variant="inverse" size="default">
                <a href="https://kibroo.com" target="_blank" rel="noopener noreferrer">
                  Visit Website
                  <ExternalLink aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="inverseOutline" size="default">
                <a href="https://app.kibroo.com" target="_blank" rel="noopener noreferrer">
                  Launch Application
                  <ExternalLink aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="inverseOutline" size="default">
                <Link href="/projects/kibroo/">
                  View Case Study
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {KIBROO_MODULES.map((module) => {
            const Icon = KIBROO_ICONS[module.iconName];

            return (
              <Card
                key={module.name}
                variant="navy"
                padding="sm"
                className="hover:bg-brand-navy-elevated gap-3 transition-colors hover:border-blue-400/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex size-9 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/15 text-blue-300">
                    <Icon className="size-4.5" aria-hidden="true" />
                  </div>
                  {module.isNew ? (
                    <Badge variant="inverse" className="font-mono text-[10px] uppercase">
                      New
                    </Badge>
                  ) : null}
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

        <p className="text-brand-navy-muted text-xs leading-relaxed">
          Platform scope note: Kibroo provides operational business management with expanding
          ERP-style capabilities for internal business workflows and does not provide banking or
          regulated financial services.
        </p>
      </Container>
    </Section>
  );
}
