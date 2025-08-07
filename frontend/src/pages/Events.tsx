import React, { useEffect, useState } from "react";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Layout from "@/components/Layout";
import { useNavigate } from "react-router-dom";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [selectedShopId, setSelectedShopId] = useState("");
  const navigate = useNavigate();

  const AUTH_TOKEN =
    "eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2Q0JDLUhTNTEyIiwiemlwIjoiREVGIn0.zWBHPcjHsczuQYw4_wQsQ1x-XSBEAMqjq6vX0Z6x5bKV_A0pePrqgpUCZ4_iaN4L7hPzz7o2bdzDTWQFBnsg_o0nys8A54te._O5d6_Dl57fP1M6uhuBa-A.1mh8688AuMxzcFRTxg9OMIznaXHX_A5ynJWWE22Ddu_4aT6SVvzV411XG_91sjt28N5d7Exi4y3DnWs8Xh-cBD44OM-5SRJyRdyDTvj3EZlw1Ac_I8jOg3ldayXYOCNfYIreaieT90CaG1bPnL7hFft7nzmSVPksgn01BoVapRM.wKlNJanTGxGK-W_CjZmHE9LQ_d0riPpYRBFA4Cjyqks";

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(
          "https://x8ki-letl-twmt.n7.xano.io/api:sCveXGAD/events",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${AUTH_TOKEN}`, // 👈 Add your token here
            },
          }
        );
        const data = await res.json();
        setEvents(data || []);
      } catch (err) {
        console.error("Failed to fetch events:", err);
      }
    };
    fetchEvents();
  }, []);

  // Extract unique shops for dropdown
  const uniqueShops = Array.from(
    new Map(
      events
        .filter((event) => event._shops)
        .map((event) => [event._shops.id, event._shops])
    ).values()
  );

  // Filter events by selected shop
  const filteredEvents = selectedShopId
    ? events.filter((event) => event._shops?.id === selectedShopId)
    : events;

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 py-10">
          <h1 className="text-3xl font-bold text-center mb-8">
            Explore All Events
          </h1>

          {/* Shop Filter Dropdown */}
          <div className="mb-8 max-w-md mx-auto">
            <select
              className="w-full border p-2 rounded-md"
              value={selectedShopId}
              onChange={(e) => setSelectedShopId(e.target.value)}
            >
              <option value="">All Shops</option>
              {uniqueShops.map((shop) => (
                <option key={shop.id} value={shop.id}>
                  {shop.name}
                </option>
              ))}
            </select>
          </div>

          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => {
                const seo = event._events_seo_of_items;
                const image = event._item_images_of_items?.items?.[0];
                return (
                  <Card
                    key={event.id}
                    className="overflow-hidden shadow-soft border-0 hover:shadow-medium transition-all duration-300 hover:-translate-y-1 group"
                  >
                    {image?.display_image && (
                      <img
                        src={image.display_image}
                        alt={seo?.performer_name || "Event image"}
                        loading="lazy"
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-1">
                        {seo?.performer_name || "Unnamed Event"}
                      </h3>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <CalendarDays className="h-4 w-4" />
                          <span>
                            {seo?.start_time
                              ? new Date(seo.start_time).toLocaleDateString()
                              : "Date not set"}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4" />
                          <span>
                            {seo?.start_time
                              ? new Date(seo.start_time).toLocaleTimeString(
                                  [],
                                  {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  }
                                )
                              : "Time not set"}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4" />
                          <span>{seo?.address || "Location unavailable"}</span>
                        </div>
                      </div>
                      <Button
                        className="w-full mt-4"
                        variant="outline"
                        onClick={() =>
                          navigate(`/events/${event.id.toString()}`)
                        }
                      >
                        Learn More
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-muted-foreground mt-12">
              No events found.
            </p>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Events;
