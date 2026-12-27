import Event from "./Event";

const DailyEvents = ({ events }) => (
  <div>
    <hr />
    <h4 className="text-center">{events.message}</h4>
    <h4>
      {(events.events ?? []).map((event) => (
        <Event
          event={event}
          images={event.includes("birthday") ? events.villager_images : undefined}
          key={event}
        />
      ))}
    </h4>
  </div>
);

export default DailyEvents;
