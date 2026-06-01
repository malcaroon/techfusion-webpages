const cities = [
  { name: 'London', file: 'london' },
  { name: 'New York City', file: 'newyork' },
  { name: 'Tokyo', file: 'tokyo' },
  { name: 'Paris', file: 'paris' },
  { name: 'Los Angeles', file: 'losangeles' },
  { name: 'San Francisco', file: 'sanfrancisco' },
  { name: 'Toronto', file: 'toronto' },
  { name: 'Berlin', file: 'berlin' },
]

export default function CityPicker() {
  return (
    <section className="bg-white w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-16 md:py-20">
        <h2 className="text-[28px] md:text-[32px] leading-[1.1] tracking-[-0.02em] text-[#1B1917] font-bold text-center">
          Pick your city
        </h2>
        <p className="mt-3 text-base text-[#9894A8] text-center max-w-xl mx-auto">
          Start with a base map, or create your own custom map with our map maker.
        </p>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cities.map((city) => (
            <a
              key={city.name}
              href="#"
              className="group rounded-2xl bg-[#F5F5F3] overflow-hidden hover:bg-[#FAF2EC] transition-colors"
            >
              <div className="aspect-[4/3] bg-gradient-to-br from-white to-[#EBEBED] flex items-center justify-center">
                <div className="text-center">
                  <div className="mx-auto mb-2 h-10 w-10 rounded-xl bg-white/60 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9894A8" strokeWidth="1.5">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <span className="text-xs text-[#9894A8]">City</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-semibold text-[#1B1917] group-hover:text-[#3F83DB] transition-colors">
                  {city.name}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
