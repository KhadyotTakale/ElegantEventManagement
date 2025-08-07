import { ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { StarRating } from "./StartRating";
import { Review } from "@/types/event";

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard = ({ review }: ReviewCardProps) => {
  return (
    <Card className="shadow-card hover:shadow-elegant transition-shadow duration-300">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="font-semibold text-foreground">{review.userName}</h4>
            <p className="text-sm text-muted-foreground">{review.date}</p>
          </div>
          <StarRating rating={review.rating} size="sm" />
        </div>

        <p className="text-muted-foreground mb-4 leading-relaxed">
          {review.comment}
        </p>

        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground"
          >
            <ThumbsUp className="h-4 w-4 mr-1" />
            Helpful ({review.helpful})
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
