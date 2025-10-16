import { useState } from "react";
import { StatsCard } from "@/components/StatsCard";
import { BookingCard } from "@/components/BookingCard";
import { ObjectiveSection } from "@/components/ObjectiveSection";
import { RevenueChart } from "@/components/RevenueChart";
import { PopularRoutesChart } from "@/components/PopularRoutesChart";
import { BookingFormDialog } from "@/components/BookingFormDialog";
import { Button } from "@/components/ui/button";
import { Train, TrendingUp, Users, IndianRupee, Plus, BarChart3 } from "lucide-react";
import trainStationBg from "@/assets/train-station-bg.jpg";

const Index = () => {
  const [bookingDialogOpen, setBookingDialogOpen] = useState(false);

  const stats = [
    { title: "Total Bookings", value: "12,456", icon: Train, trend: "+23.5% from last month", trendUp: true },
    { title: "Revenue Generated", value: "₹8.5M", icon: IndianRupee, trend: "+18.2% from last month", trendUp: true },
    { title: "Active Users", value: "3,842", icon: Users, trend: "+12.8% from last month", trendUp: true },
    { title: "Growth Rate", value: "34.2%", icon: TrendingUp, trend: "+5.1% from last quarter", trendUp: true }
  ];

  const bookings = [
    {
      id: "BK001",
      trainNumber: "12301",
      trainName: "Rajdhani Express",
      from: "New Delhi",
      to: "Mumbai",
      date: "2025-10-20",
      passengers: 2,
      status: "confirmed" as const,
      price: "₹4,500",
      bookingDate: "2025-10-15",
      pnr: "2341567890",
      class: "2A"
    },
    {
      id: "BK002",
      trainNumber: "12002",
      trainName: "Shatabdi Express",
      from: "Bangalore",
      to: "Chennai",
      date: "2025-10-22",
      passengers: 1,
      status: "confirmed" as const,
      price: "₹1,200",
      bookingDate: "2025-10-16",
      pnr: "1234567891",
      class: "CC"
    },
    {
      id: "BK003",
      trainNumber: "12423",
      trainName: "Dibrugarh Express",
      from: "Kolkata",
      to: "Dibrugarh",
      date: "2025-10-25",
      passengers: 4,
      status: "pending" as const,
      price: "₹6,800",
      bookingDate: "2025-10-17",
      pnr: "9876543210",
      class: "3A"
    }
  ];

  const objective = {
    objective: "Optimize railway ticket booking operations and enhance customer satisfaction through data-driven insights",
    keyResults: [
      { text: "Increase online booking conversion rate by 25% through improved UX", progress: 78 },
      { text: "Reduce booking cancellation rate from 15% to 8% by Q4 2025", progress: 62 },
      { text: "Achieve 95% on-time payment processing with zero failures", progress: 91 },
      { text: "Grow monthly active users to 50,000 by December 2025", progress: 45 }
    ]
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Image with Overlay */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${trainStationBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background/95" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <header className="text-center space-y-4 py-8">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-in fade-in slide-in-from-top-4 duration-700">
            Railway Analytics Dashboard
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-top-5 duration-700 delay-100">
            Real-time insights into train ticket bookings, revenue trends, and operational performance
          </p>
          <div className="flex gap-3 justify-center pt-4 animate-in fade-in slide-in-from-top-6 duration-700 delay-200">
            <Button 
              onClick={() => setBookingDialogOpen(true)}
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity shadow-[var(--shadow-elevated)]"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Booking
            </Button>
            <Button variant="outline" className="backdrop-blur-md bg-card/50">
              <BarChart3 className="w-4 h-4 mr-2" />
              View Reports
            </Button>
          </div>
        </header>

        {/* Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
          {stats.map((stat, index) => (
            <StatsCard key={index} {...stat} />
          ))}
        </section>

        {/* Objective Section */}
        <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
          <ObjectiveSection {...objective} />
        </section>

        {/* Data Analysis Charts */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-350">
          <RevenueChart />
          <PopularRoutesChart />
        </section>

        {/* Bookings Section */}
        <section className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Recent Bookings</h2>
            <p className="text-sm text-muted-foreground">Click to view details</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {bookings.map((booking) => (
              <BookingCard key={booking.id} {...booking} />
            ))}
          </div>
        </section>
      </div>

      {/* Booking Form Dialog */}
      <BookingFormDialog open={bookingDialogOpen} onOpenChange={setBookingDialogOpen} />
    </div>
  );
};

export default Index;
