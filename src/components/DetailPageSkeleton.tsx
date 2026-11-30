/** Shared loading shell for statically-pre-rendered detail routes under Cache Components. */
export function DetailPageSkeleton() {
  return (
    <>
      <section className="bg-gradient-navy pb-14 pt-32 text-navy-foreground md:pb-20 md:pt-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-4 w-48 animate-pulse rounded-full bg-white/15" />
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="h-3.5 w-36 animate-pulse rounded-full bg-gold/40" />
              <div className="h-12 w-3/4 animate-pulse rounded-2xl bg-white/20" />
              <div className="h-20 w-full animate-pulse rounded-2xl bg-white/10" />
              <div className="flex gap-3 pt-2">
                <div className="h-11 w-44 animate-pulse rounded-full bg-gold/50" />
                <div className="h-11 w-36 animate-pulse rounded-full bg-white/15" />
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="aspect-[16/10] w-full animate-pulse rounded-3xl border border-white/15 bg-white/10" />
            </div>
          </div>
        </div>
      </section>
      <section className="bg-background py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="h-80 animate-pulse rounded-3xl border border-border bg-card lg:col-span-6" />
            <div className="h-80 animate-pulse rounded-3xl border border-border bg-card lg:col-span-6" />
          </div>
        </div>
      </section>
    </>
  );
}
