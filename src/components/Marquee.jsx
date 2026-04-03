export default function Marquee({ items }) {
  const doubled = [...items, ...items]
  return (
    <div className="marquee-container bg-[#111] border-y border-white/5 py-4 overflow-hidden">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-3 text-sm font-heading font-bold uppercase tracking-widest text-gray-500 flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-[#E85D26] flex-shrink-0" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
