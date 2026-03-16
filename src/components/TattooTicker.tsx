const items = [
  '✦ Blackwork',
  '✦ Fine Line',
  '✦ Lettering',
  '✦ Flash Design',
  '✦ Custom Ink',
  '✦ Tattoo Culture',
  '✦ Skin Art',
  '✦ Studio Concept',
  '✦ Aftercare',
  '✦ Ritual & Identity'
]

export default function TattooTicker() {
  const loopItems = [...items, ...items]

  return (
    <div className="relative mt-10 overflow-hidden border-y border-white/10 bg-white/[0.03]">
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-black to-transparent" />

      <div className="flex w-max animate-[ticker_28s_linear_infinite] gap-3 px-4 py-4">
        {loopItems.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="whitespace-nowrap rounded-full border border-white/10 bg-black/40 px-4 py-2 text-xs text-white/70 backdrop-blur"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}