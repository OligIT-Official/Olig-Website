export default function SectionTag({ children }) {
  return (
    <span className="inline-flex items-center gap-2 bg-[#E85D26]/10 border border-[#E85D26]/20 text-[#E85D26] text-xs font-bold tracking-[2px] uppercase px-4 py-1.5 rounded-full mb-5">
      <span className="w-1.5 h-1.5 rounded-full bg-[#E85D26]" />
      {children}
    </span>
  )
}
