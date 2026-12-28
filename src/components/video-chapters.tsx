"use client";

/** Chapter list for a video page: each link restarts the player at that moment and brings it back into view. Works without scripts too. */
export function VideoChapters({ player, items }: { player: string; items: { time: string; label: string; href: string }[] }) {
  return (
    <ol className="flex flex-col divide-y divide-line">
      {items.map(({ time, label, href }) => (
        <li key={time}>
          <a href={href} target={player} rel="nofollow" onClick={() => document.getElementById(player)?.scrollIntoView({ block: "center", behavior: "smooth" })} className="flex min-h-11 items-center gap-3 px-4 py-2.5 text-[15px] leading-5 hover:bg-mint-50"><span className="w-9 shrink-0 font-mono text-[13px] text-green-700">{time}</span>{label}</a>
        </li>
      ))}
    </ol>
  );
}
