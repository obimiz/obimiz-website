import Image from 'next/image';
import { ImageIcon } from 'lucide-react';
import { Badge, Card } from '@/components/ui';
import type { ProjectScreenshot } from '@/types/content';

export interface ProjectGalleryProps {
  projectName: string;
  screenshots: readonly ProjectScreenshot[];
  pendingMediaAreas: readonly string[];
}

export function ProjectGallery({
  projectName,
  screenshots,
  pendingMediaAreas,
}: ProjectGalleryProps) {
  if (screenshots.length > 0) {
    return (
      <div className="grid gap-5 md:grid-cols-2">
        {screenshots.map((shot) => (
          <figure
            key={shot.src}
            className="border-border overflow-hidden rounded-xl border bg-white shadow-xs"
          >
            <div className="bg-surface-muted relative aspect-[16/10] w-full">
              <Image src={shot.src} alt={shot.alt} fill className="object-cover" />
            </div>
            <figcaption className="border-border text-muted-foreground border-t px-4 py-3 text-xs leading-relaxed">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    );
  }

  return (
    <Card variant="muted" padding="md" className="gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="border-brand-blue-border text-brand-blue flex size-9 items-center justify-center rounded-lg border bg-white shadow-xs">
            <ImageIcon className="size-4.5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-brand-navy text-base font-semibold">
              Application Screenshots &amp; Visual Gallery
            </h3>
            <p className="text-muted-foreground text-xs">
              Genuine screenshots for {projectName} are pending upload — no placeholder mockups are
              fabricated.
            </p>
          </div>
        </div>
        <Badge variant="outline" className="font-mono text-[11px]">
          Approved Media Pending
        </Badge>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {pendingMediaAreas.map((area, index) => (
          <div
            key={area}
            className="border-border-strong flex items-start gap-3 rounded-lg border border-dashed bg-white px-4 py-3.5"
          >
            <span className="text-brand-blue font-mono text-xs font-semibold">0{index + 1}</span>
            <p className="text-brand-navy text-xs leading-relaxed">{area}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
