import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronDown, ChevronUp, Train, Calendar, Users, MapPin, CreditCard } from "lucide-react";

interface BookingCardProps {
  id: string;
  trainNumber: string;
  trainName: string;
  from: string;
  to: string;
  date: string;
  passengers: number;
  status: "confirmed" | "pending" | "cancelled";
  price: string;
  bookingDate: string;
  pnr: string;
  class: string;
}

export const BookingCard = ({ 
  id, trainNumber, trainName, from, to, date, passengers, status, price, bookingDate, pnr, class: ticketClass 
}: BookingCardProps) => {
  const [expanded, setExpanded] = useState(false);

  const statusColors = {
    confirmed: "bg-success text-success-foreground",
    pending: "bg-accent text-accent-foreground",
    cancelled: "bg-destructive text-destructive-foreground"
  };

  return (
    <Card 
      className="backdrop-blur-md bg-card/80 border-border/50 p-6 cursor-pointer transition-all hover:shadow-[var(--shadow-elevated)] duration-300"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
              <Train className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-lg">{trainName}</h3>
              <p className="text-sm text-muted-foreground">{trainNumber}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={statusColors[status]}>{status.toUpperCase()}</Badge>
            {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="font-semibold">{from}</span>
            <span className="text-muted-foreground">→</span>
            <span className="font-semibold">{to}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            {date}
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Users className="w-4 h-4" />
            {passengers} Passenger{passengers > 1 ? 's' : ''}
          </div>
          <p className="font-bold text-lg text-primary">{price}</p>
        </div>

        {expanded && (
          <div className="pt-4 border-t border-border/50 space-y-3 animate-in slide-in-from-top-2 duration-300">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">PNR Number</p>
                <p className="font-semibold">{pnr}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Class</p>
                <p className="font-semibold">{ticketClass}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Booking Date</p>
                <p className="font-semibold">{bookingDate}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Booking ID</p>
                <p className="font-semibold">#{id}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10">
              <CreditCard className="w-4 h-4 text-primary" />
              <p className="text-sm text-muted-foreground">Payment completed via UPI</p>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
};
