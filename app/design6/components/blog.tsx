const posts = [
  {
    category: 'Business',
    title: '10 Strategies to Turn Returns into Opportunities',
    body: 'Returns are unavoidable in online retail. All the more important to develop solutions that are good for business and even better for customer satisfaction.',
  },
  {
    category: 'Guides',
    title: 'Writing the Perfect Return Policy: Transparent & Customer-Friendly',
    body: 'Returns are unavoidable — but they don\'t have to be a necessary evil. With a well-thought-out return strategy, you strengthen customer loyalty and build trust.',
  },
  {
    category: 'Business',
    title: '8 Tips Against Return Chaos on Black Friday & Co.',
    body: 'How to manage your returns stress-free during Black Friday, Christmas & Co. with a returns solution.',
  },
]

export default function Blog() {
  return (
    <section className="w-full bg-[#ffffff]">
      <div className="mx-auto max-w-[1200px] px-6 py-20 md:py-28">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-[48px] md:text-[56px] text-[#051923] leading-[1.07] font-bold" style={{ fontFamily: 'system-ui, sans-serif' }}>
            Resources
          </h2>
          <a
            href="#"
            className="hidden md:inline-flex items-center gap-2 text-[14px] font-medium text-[#051923] hover:underline"
            style={{ fontFamily: 'system-ui, sans-serif' }}
          >
            View all
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <a
              key={post.title}
              href="#"
              className="group bg-[#ffffff] rounded-[16px] overflow-hidden flex flex-col border border-[#e0e0e0] hover:shadow-[rgba(0,0,0,0.1)0px_1px_3px_0px,rgba(0,0,0,0.06)0px_1px_2px_0px] transition-shadow"
            >
              <div className="aspect-[16/9] bg-[#eef0f2] flex items-center justify-center">
                <span className="text-[36px]">📄</span>
              </div>
              <div className="p-[32px] flex flex-col gap-3 flex-1">
                <span className="text-[12px] font-semibold text-[#525252] uppercase tracking-[0.36px]" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  {post.category}
                </span>
                <h3 className="text-[22px] text-[#051923] leading-[1.27] font-semibold group-hover:underline" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  {post.title}
                </h3>
                <p className="text-[14px] text-[#525252] leading-[1.54] tracking-[0.05px] flex-1" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  {post.body}
                </p>
                <span className="text-[14px] font-medium text-[#051923] group-hover:underline mt-2" style={{ fontFamily: 'system-ui, sans-serif' }}>
                  Read more
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-8 md:hidden text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#051923] hover:underline"
            style={{ fontFamily: 'system-ui, sans-serif' }}
          >
            View all
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
