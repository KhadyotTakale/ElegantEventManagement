import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Event } from "@/types/event";

interface RelatedEventsProps {
  events: Event[];
  currentEventId: string;
}

export const RelatedEvents = ({
  events,
  currentEventId,
}: RelatedEventsProps) => {
  const relatedEvents = events
    .filter((event) => event.id !== currentEventId)
    .slice(0, 3);

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold mb-6">Related Events</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedEvents.map((event) => (
          <Card
            key={event.id}
            className="overflow-hidden shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="aspect-video overflow-hidden">
              <img
                src={event.bannerImage}
                alt={event.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                {event.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                {event.description}
              </p>
              {event.price && (
                <p className="text-sm font-medium text-primary mb-3">
                  {event.price}
                </p>
              )}
              <Link to={`/event/${event.id}`}>
                <Button variant="outline" size="sm" className="w-full">
                  Learn More
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
