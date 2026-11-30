import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { MotionPreset, PageMotion } from "./PageMotion";

export function PageBanner({
  eyebrow,
  title,
  description,
  pagePath,
  pageLabel,
  motionPreset = "reveal3d",
}: {
  eyebrow: string;
  title: string;
  description: string;
  pagePath?: string;
  pageLabel?: string;
  motionPreset?: MotionPreset;
}) {
  const breadcrumbJsonLd =
    pagePath && pageLabel
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://yadadritoursandtravels.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: pageLabel,
              item: `https://yadadritoursandtravels.com${pagePath}`,
            },
          ],
        }
      : null;

  return (
    <section className="bg-gradient-navy pb-12 pt-28 text-navy-foreground sm:pt-32 md:pb-18 md:pt-40">
      {breadcrumbJsonLd && <JsonLd data={breadcrumbJsonLd} />}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <PageMotion preset={motionPreset}>
          {pageLabel && (
            <nav
              aria-label="Breadcrumb"
              className="mb-3 flex items-center gap-2 text-xs text-navy-foreground/70"
            >
              <Link href="/" className="hover:text-gold">
                Home
              </Link>
              <span>/</span>
              <span className="text-gold">{pageLabel}</span>
            </nav>
          )}
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold">
            {eyebrow}
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-navy-foreground/80">
            {description}
          </p>
        </PageMotion>
      </div>
    </section>
  );
}
