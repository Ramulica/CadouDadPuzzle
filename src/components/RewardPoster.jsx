import { REWARD_TICKET_COUNT, STANDUP_SHOWS } from '../game/shows'

export default function RewardPoster() {
  return (
    <section className="reward-poster mt-6 overflow-hidden rounded-2xl border border-amber-300/30 bg-[#140c08] text-left">
      <div className="border-b border-amber-300/20 bg-[linear-gradient(180deg,#3a1408,#140c08)] px-4 py-5 md:px-6">
        <p className="font-display text-[11px] tracking-[0.35em] text-amber-200/80">
          RECOMPENSĂ
        </p>
        <h3 className="mt-2 font-display text-2xl tracking-[0.12em] text-amber-100 md:text-3xl">
          {REWARD_TICKET_COUNT} BILETE LA STAND-UP
        </h3>
        <p className="mt-3 max-w-2xl text-base text-amber-50/85">
          Alegi un spectacol din afiș. Pentru rezervare, contactează developerul.
        </p>
      </div>

      <div className="grid gap-4 p-4 md:grid-cols-2 md:p-5">
        {STANDUP_SHOWS.map((show) => (
          <article
            key={show.id}
            className="overflow-hidden rounded-xl border border-amber-200/15 bg-black/35"
          >
            <img
              src={show.poster}
              alt={show.title}
              className="h-40 w-full object-cover object-top md:h-44"
            />
            <div className="px-3 py-3">
              <p className="font-mono-tech text-[11px] tracking-widest text-amber-200/70">
                {show.venue} · {show.city}
              </p>
              <p className="mt-1 font-display text-sm tracking-[0.08em] text-amber-100">
                {show.dateLabel} · {show.time}
              </p>
              <p className="mt-2 text-sm leading-snug text-amber-50/90">{show.title}</p>
              <p className="mt-1 text-sm text-amber-50/70">{show.lineup}</p>
              <p className="mt-1 text-sm text-amber-200/70">Opening: {show.opening}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
