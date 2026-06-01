const logos = Array.from({ length: 8 }, (_, i) => i)

export default function LogoBar() {
  return (
    <section className="bg-parchment-card w-full border-y border-stone/20">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        <p className="text-center text-sm text-graphite mb-8">
          Trusted by 1,000s of global teams
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {logos.map((i) => (
            <div
              key={i}
              className="h-6 w-20 rounded-[8px] bg-stone/30 flex items-center justify-center"
            >
              <div className="h-3 w-14 rounded-[4px] bg-stone/40" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
