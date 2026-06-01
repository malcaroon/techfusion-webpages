const logos = [
  'FILA', 'Asphaltgold', 'Emma & Noah', 'Snocks', 'Fielmann',
  'Got Bag', 'Juicy Couture', 'Kess Berlin', 'Lanius', 'Pegador', 'Hunter',
]

export default function LogoBar() {
  return (
    <section className="w-full bg-[#eef0f2] border-y border-[#e0e0e0]">
      <div className="mx-auto max-w-[1200px] px-6 py-8">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {logos.map((logo) => (
            <span
              key={logo}
              className="text-[14px] font-medium text-[#525252] tracking-[0.05px]"
              style={{ fontFamily: 'system-ui, sans-serif' }}
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
