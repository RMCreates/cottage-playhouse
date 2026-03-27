import Image from "next/image";
import Link from "next/link";

const photos = [
  { src: "/DSC_5377.jpg", alt: "Children at The Cottage Playhouse" },
  { src: "/DSC_5391.jpg", alt: "Playhouse activities" },
  { src: "/DSC_5346.jpg", alt: "Art time at The Cottage Playhouse" },
  { src: "/DSC_5315.jpg", alt: "Outdoor play area" },
  { src: "/DSC_5299.jpg", alt: "Learning and exploring" },
  { src: "/IMG_0404.jpg", alt: "Cottage Playhouse classroom" },
];

export default function GalleryPreview() {
  return (
    <section
      className="w-full px-4"
      style={{ backgroundColor: "var(--soft-yellow)", paddingTop: "4rem", paddingBottom: "1rem" }}
    >
      <div className="mx-auto max-w-5xl">
        <h2
          className="text-3xl font-bold text-center mb-8"
          style={{ color: "var(--ink)" }}
        >
          Life at The Cottage Playhouse
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className="relative rounded-2xl overflow-hidden"
              style={{ aspectRatio: "4/3" }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-300 hover:scale-[1.06]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/gallery"
            className="font-semibold hover:opacity-80 transition-opacity"
            style={{
              color: "var(--coral)",
              fontFamily: "var(--font-nunito-sans), sans-serif",
            }}
          >
            View Full Gallery →
          </Link>
        </div>
      </div>
    </section>
  );
}
