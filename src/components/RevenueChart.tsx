import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  { month: "Jan", revenue: 620000, bookings: 890 },
  { month: "Feb", revenue: 710000, bookings: 1050 },
  { month: "Mar", revenue: 820000, bookings: 1180 },
  { month: "Apr", revenue: 750000, bookings: 1020 },
  { month: "May", revenue: 880000, bookings: 1290 },
  { month: "Jun", revenue: 920000, bookings: 1340 },
  { month: "Jul", revenue: 980000, bookings: 1450 },
  { month: "Aug", revenue: 1050000, bookings: 1520 },
  { month: "Sep", revenue: 1120000, bookings: 1680 },
  { month: "Oct", revenue: 850000, bookings: 1245 }
];

export const RevenueChart = () => {
  return (
    <Card className="backdrop-blur-md bg-card/80 border-border/50 p-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-bold">Revenue & Booking Trends</h3>
          <p className="text-sm text-muted-foreground">Monthly performance analysis</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="month" 
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
              yAxisId="left"
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
              yAxisId="right"
              orientation="right"
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
                fontSize: '12px'
              }}
            />
            <Legend />
            <Line 
              yAxisId="left"
              type="monotone" 
              dataKey="revenue" 
              stroke="hsl(var(--primary))" 
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--primary))', r: 4 }}
              activeDot={{ r: 6 }}
              name="Revenue (₹)"
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="bookings" 
              stroke="hsl(var(--secondary))" 
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--secondary))', r: 4 }}
              activeDot={{ r: 6 }}
              name="Bookings"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
