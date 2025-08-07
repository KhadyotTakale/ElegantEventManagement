import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/Header";

export const EventDetails = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const AUTH_TOKEN =
    "eyJhbGciOiJBMjU2S1ciLCJlbmMiOiJBMjU2Q0JDLUhTNTEyIiwiemlwIjoiREVGIn0.zWBHPcjHsczuQYw4_wQsQ1x-XSBEAMqjq6vX0Z6x5bKV_A0pePrqgpUCZ4_iaN4L7hPzz7o2bdzDTWQFBnsg_o0nys8A54te._O5d6_Dl57fP1M6uhuBa-A.1mh8688AuMxzcFRTxg9OMIznaXHX_A5ynJWWE22Ddu_4aT6SVvzV411XG_91sjt28N5d7Exi4y3DnWs8Xh-cBD44OM-5SRJyRdyDTvj3EZlw1Ac_I8jOg3ldayXYOCNfYIreaieT90CaG1bPnL7hFft7nzmSVPksgn01BoVapRM.wKlNJanTGxGK-W_CjZmHE9LQ_d0riPpYRBFA4Cjyqks";
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await fetch(
          "https://x8ki-letl-twmt.n7.xano.io/api:sCveXGAD/events",
          {
            headers: {
              Authorization: AUTH_TOKEN,
              "Content-Type": "application/json",
            },
          }
        );
        const data = await res.json();
        const matched = data.find((e: any) => String(e.id) === eventId);
        setEvent(matched || null);
      } catch (err) {
        console.error("Failed to fetch event:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [eventId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-gradient-subtle">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Event Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The event you're looking for doesn't exist.
          </p>
          <Link to="/">
            <Button>Return to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const seo = event._events_seo_of_items;
  const shop = event._shops;
  const image = event._item_images_of_items?.items?.[0]?.display_image;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Header />

      {/* Hero Image */}
      <div className="relative h-64 md:h-96 overflow-hidden">
        <img
          src={image}
          alt={seo?.performer_name || event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute bottom-6 left-6 right-6 text-white">
          <h1 className="text-3xl md:text-5xl font-bold">
            {seo?.performer_name || event.title}
          </h1>
          <p className="text-lg">{shop?.name}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Card className="shadow-card mb-8">
          <CardContent className="p-6 grid gap-4 md:grid-cols-3">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Date</p>
                <p className="font-semibold">
                  {seo?.start_time
                    ? new Date(seo.start_time).toLocaleDateString()
                    : "Not set"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Time</p>
                <p className="font-semibold">
                  {seo?.start_time
                    ? new Date(seo.start_time).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : "Not set"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-semibold">{seo?.address || "N/A"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-card">
          <CardContent className="p-6">
            <h2 className="text-xl font-bold mb-4">About This Event</h2>
            <p className="text-muted-foreground leading-relaxed">
              {event.description || "No description provided."}
            </p>

            {seo?.url && (
              <Button
                asChild
                size="lg"
                className="mt-6 bg-gradient-primary hover:opacity-90 transition-opacity"
              >
                <a href={seo.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Go to Website
                </a>
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
