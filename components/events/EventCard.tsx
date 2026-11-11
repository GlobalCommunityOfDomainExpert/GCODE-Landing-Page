export type EventCardProps = {
  id: number;
  title: string;
  meta: string;
  tag: string;
  price?: string;
  upcoming?: boolean;
};

/** Event tile linking to the event on events.gcode.in. Image is read from /assets/events/ev-{id}.webp. */
export default function EventCard({ id, title, meta, tag, price, upcoming }: EventCardProps) {
  return (
    <a className="evc reveal" href={`https://events.gcode.in/events/${id}`}>
      <div className="evc__img">
        <img src={`/assets/events/ev-${id}.webp`} alt="" loading="lazy" />
        {upcoming ? <span className="evc__up">Upcoming</span> : <span className="evc__past">Past event</span>}
      </div>
      <div className="evc__body">
        <div className="evc__tags"><span>{tag}</span>{price && <span className="evc__price">{price}</span>}</div>
        <h3>{title}</h3>
        <p>{meta}</p>
      </div>
    </a>
  );
}

export function EventGrid({ events, cols }: { events: EventCardProps[]; cols?: 2 }) {
  return (
    <div className={`evgrid${cols ? ` evgrid--${cols}` : ""}`}>
      {events.map((e) => <EventCard key={e.id} {...e} />)}
    </div>
  );
}
