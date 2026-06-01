const posts = [
  {
    category: 'Competitors',
    date: 'May 29, 2026',
    title: 'How much does Smartlead really cost? A full 2026 pricing breakdown',
  },
  {
    category: 'Competitors',
    date: 'May 29, 2026',
    title: 'What does Smartlead really do? Features vs marketing claims (2026)',
  },
  {
    category: 'Competitors',
    date: 'May 29, 2026',
    title: 'Amplemarket vs Smartlead: the complete 2026 comparison',
  },
  {
    category: 'Competitors',
    date: 'May 28, 2026',
    title: 'How much does Reply.io really cost in 2026? Pricing, hidden costs, and full stack TCO',
  },
]

interface BlogGridProps {
  postImages?: string[]
}

export default function BlogGrid({ postImages }: BlogGridProps) {
  return (
    <section className="bg-whisper-gray w-full">
      <div className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-[28px] leading-[1.1] tracking-[-0.48px] text-midnight-ink font-medium">
            Level-up your sales game
          </h2>
          <a
            href="#"
            className="inline-flex items-center gap-1 text-sm font-medium text-intelligence-blue hover:opacity-80"
          >
            View all articles
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map((post, i) => (
            <a
              key={i}
              href="#"
              className="rounded-xl bg-canvas-white overflow-hidden shadow-[rgba(17,17,17,0.02)_0px_-6px_6px_0px,rgba(17,17,17,0.01)_0px_-23px_9px_0px] border border-midnight-ink/5 group"
            >
              <div className="aspect-[16/9] bg-whisper-gray flex items-center justify-center overflow-hidden">
                {postImages?.[i] ? (
                  <img src={postImages[i]} alt={post.title} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xs text-muted-ash">Thumbnail</span>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 text-xs text-muted-ash mb-2">
                  <span className="font-medium text-phoenix-orange">{post.category}</span>
                  <span>·</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="text-sm font-medium text-midnight-ink leading-snug group-hover:text-phoenix-orange transition-colors">
                  {post.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
