import { events } from "../utils/constants";

const LiveEvents = () => {
  return (
    <section className="bg-white py-10" aria-labelledby="live-events-heading">
      <div className="mx-auto max-w-screen-xl px-4">
        <h2 id="live-events-heading" className="mb-6 text-2xl font-semibold text-gray-900">
          The Best Of Live Events
        </h2>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {events.map((event) => (
            <article
              key={event.title}
              className="group relative overflow-hidden rounded-xl shadow-sm"
            >
              <img
                src={event.img}
                alt={event.title}
                className="h-56 w-full object-cover transition-transform duration-300 ease-in-out group-hover:scale-105"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveEvents;
