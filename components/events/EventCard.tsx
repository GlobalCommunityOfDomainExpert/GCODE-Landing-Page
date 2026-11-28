import { cn } from "@/lib/cn";
import { EVENTS_APP } from "@/lib/site";

export type EventCardProps = {
  id: number;
  title: string;
  meta: string;
  tag: string;
  price?: string;
  upcoming?: boolean;
};

const BADGE = "absolute left-3 top-3 rounded-full px-2.5 py-1 text-[12px] font-semibold text-white";
const TAG = "rounded-full px-2.5 py-[3px] text-[12px] font-semibold";

/** Event tile linking to the event in the Events app (/events, rewritten). Image is read from /assets/events/ev-{id}.webp. */
export default function EventCard({ id, title, meta, tag, price, upcoming }: EventCardProps) {
  return (
    <a className="reveal group/ev flex flex-col overflow-hidden rounded-[18px] border border-line bg-card transition-[translate,box-shadow] duration-300 ease-brand hover:-translate-y-1 hover:shadow-[0_28px_56px_-32px_#1a2f3f66] group-data-[tone=tint]/sec:bg-page" href={`${EVENTS_APP}/${id}`}>
      <div className="relative aspect-[8/3] overflow-hidden bg-[#e8ebef]">
        <img className="h-full w-full object-cover transition-transform duration-500 ease-brand group-hover/ev:scale-[1.03]" src={`/assets/events/ev-${id}.webp`} alt="" loading="lazy" />
        {upcoming
          ? <span className={cn(BADGE, "bg-red")}>Upcoming</span>
          : <span className={cn(BADGE, "bg-[rgba(15,29,41,.75)]")}>Past event</span>}
      </div>
      <div className="grid gap-2 px-[22px] pb-6 pt-5">
        <div className="flex flex-wrap gap-1.5">
          <span className={cn(TAG, "bg-[#1b30410f] text-navy")}>{tag}</span>
          {price && <span className={cn(TAG, "bg-red-soft text-red")}>{price}</span>}
        </div>
        <h3 className="text-[18px] leading-[1.3]">{title}</h3>
        <p className="text-[14px] text-ink-2">{meta}</p>
      </div>
    </a>
  );
}

export function EventGrid({ events, cols = 3 }: { events: EventCardProps[]; cols?: 2 | 3 }) {
  return (
    <div className={cn("grid gap-[22px] upto-640:grid-cols-1", cols === 2 ? "grid-cols-2" : "grid-cols-3 upto-960:grid-cols-2")}>
      {events.map((e) => <EventCard key={e.id} {...e} />)}
    </div>
  );
}
