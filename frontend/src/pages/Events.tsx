import React, { useEffect, useState } from "react";
import { CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Events = () => {
  const [shops, setShops] = useState([]);
  const [selectedShopId, setSelectedShopId] = useState("");
  const [events, setEvents] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("all");

  useEffect(() => {
    const fetchShops = async () => {
      try {
        const res = await fetch(
          "https://x8ki-letl-twmt.n7.xano.io/api:2duosZ1Y/shops"
        );
        const data = await res.json();
        setShops(data);
        if (data.length > 0) {
          setSelectedShopId(data[0].id.toString());
        }
      } catch (err) {
        console.error("Failed to fetch shops:", err);
      }
    };
    fetchShops();
  }, []);

  useEffect(() => {
    if (!selectedShopId) return;
    const fetchEvents = async () => {
      try {
        const res = await fetch(
          "https://x8ki-letl-twmt.n7.xano.io/api:2duosZ1Y/get-events-by-shop-id",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ shop_id: Number(selectedShopId) }),
          }
        );
        const data = await res.json();
        setEvents(data.events || []);
      } catch (err) {
        console.error("Failed to fetch events:", err);
        setEvents([]);
      }
    };
    fetchEvents();
  }, [selectedShopId]);

  const filteredEvents = events.filter((event) => {
    return (
      selectedLocation === "all" ||
      event.location.toLowerCase().includes(selectedLocation.toLowerCase())
    );
  });

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        <div className="bg-gradient-soft border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center animate-fade-in">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Explore Events by Shop
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Select a shop and discover its upcoming events.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-card rounded-lg shadow-soft p-6 mb-8 animate-slide-up flex flex-col md:flex-row gap-4">
            <Select
              value={selectedShopId}
              onValueChange={(value) => setSelectedShopId(value)}
            >
              <SelectTrigger className="w-full md:w-1/3">
                <SelectValue placeholder="Select Shop" />
              </SelectTrigger>
              <SelectContent>
                {shops.map((shop) => (
                  <SelectItem key={shop.id} value={shop.id.toString()}>
                    {shop.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Location Filter */}
            <Select
              value={selectedLocation}
              onValueChange={setSelectedLocation}
            >
              <SelectTrigger className="w-full md:w-1/3">
                <SelectValue placeholder="Filter by Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {Array.from(new Set(events.map((e) => e.location))).map(
                  (loc) => (
                    <SelectItem key={loc} value={loc.toLowerCase()}>
                      {loc}
                    </SelectItem>
                  )
                )}
              </SelectContent>
            </Select>
          </div>

          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event, index) => (
                <Card
                  key={event.id}
                  className="overflow-hidden shadow-soft border-0 hover:shadow-medium transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {event.image?.url && (
                    <img
                      src={event.image.url}
                      alt={event.title}
                      loading="lazy"
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  )}
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors line-clamp-1">
                      {event.title}
                    </h3>

                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <CalendarDays className="h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4" variant="outline">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground mt-12">
              No events found for the selected shop or location.
            </p>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Events;
