import { RevealImage } from "@/components/ui/RevealImage";
import { Tilt3D } from "@/components/ui/Tilt3D";
import { site } from "@/content/site";

export function GalleryGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {site.gallery.tiles.map((tile) => (
        <Tilt3D key={tile.id} max={6} className="group relative aspect-[4/5]">
          <RevealImage
            src={tile.src}
            alt={tile.label}
            sizes="(min-width: 1024px) 33vw, 50vw"
            imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
            className="absolute inset-0"
            parallaxRange={5}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0" />
          <span className="pointer-events-none absolute bottom-0 left-0 p-4 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-white sm:p-5 sm:text-sm">
            {tile.label}
          </span>
        </Tilt3D>
      ))}
    </div>
  );
}
