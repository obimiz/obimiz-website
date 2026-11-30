import Image from 'next/image';
import { ImageIcon } from 'lucide-react';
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
            className="group border-border overflow-hidden rounded-2xl border bg-white shadow-xs"
          >
            <div className="bg-surface-muted relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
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
    <div className="border-border bg-surface-muted/70 flex items-start gap-3.5 rounded-2xl border p-5">
      <span className="border-brand-blue-border text-brand-blue flex size-9 shrink-0 items-center justify-center rounded-xl border bg-white">
        <ImageIcon className="size-4.5" aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-brand-navy text-sm font-semibold">Approved Screenshots Pending</p>
        <p className="text-muted-foreground text-xs leading-relaxed">
          Genuine interface screenshots for {projectName} will be displayed here once approved
          captures are uploaded ({pendingMediaAreas.slice(0, 3).join('; ')}). No placeholder UI
          mockups are fabricated.
        </p>
      </div>
    </div>
  );
}
