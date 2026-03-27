const games = [
  {
    id: 1,
    title: "Marvel's Spider-Man 2",
    cover: "https://via.placeholder.com/600x800/111827/e5e7eb?text=Spider-Man+2",
    slots: ["Primary", "Secondary", "Offline", "Rent"],
  },
  {
    id: 2,
    title: "God of War Ragnarök",
    cover: "https://via.placeholder.com/600x800/111827/e5e7eb?text=God+of+War+Ragnarok",
    slots: ["Primary", "Secondary", "Offline", "Rent"],
  },
  {
    id: 3,
    title: "EA Sports FC 25",
    cover: "https://via.placeholder.com/600x800/111827/e5e7eb?text=EA+Sports+FC+25",
    slots: ["Primary", "Secondary", "Offline", "Rent"],
  },
  {
    id: 4,
    title: "Ghost of Tsushima",
    cover: "https://via.placeholder.com/600x800/111827/e5e7eb?text=Ghost+of+Tsushima",
    slots: ["Primary", "Secondary", "Offline", "Rent"],
  },
];

const slotStyles = {
  Primary: "bg-violet-500/20 text-violet-200 border-violet-400/40",
  Secondary: "bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/40",
  Offline: "bg-indigo-500/20 text-indigo-200 border-indigo-400/40",
  Rent: "bg-purple-500/20 text-purple-200 border-purple-400/40",
};

export default function Products() {
  return (
    <main className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-16">
      <header className="mb-8 sm:mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-fuchsia-300">Shop</p>
        <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl md:text-4xl">Featured PlayStation Games</h1>
        <p className="mt-3 max-w-2xl text-sm text-neutral-400 sm:text-base">
          Pick your title and choose the slot type that best matches how you play.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {games.map((game) => (
          <article
            key={game.id}
            className="group overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/80 transition duration-300 hover:border-fuchsia-400/40 hover:shadow-[0_0_35px_rgba(217,70,239,0.18)]"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-neutral-800">
              <img
                src={game.cover}
                alt={`${game.title} cover`}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="space-y-4 p-4">
              <h2 className="line-clamp-2 text-base font-semibold text-white">{game.title}</h2>

              <div className="flex flex-wrap gap-2">
                {game.slots.map((slot) => (
                  <span
                    key={slot}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium ${slotStyles[slot]}`}
                  >
                    {slot}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
