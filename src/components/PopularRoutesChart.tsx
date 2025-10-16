import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  { route: "Delhi-Mumbai", bookings: 2340, revenue: 4680000 },
  { route: "Bangalore-Chennai", bookings: 1890, revenue: 2268000 },
  { route: "Kolkata-Delhi", bookings: 1650, revenue: 3630000 },
  { route: "Mumbai-Pune", bookings: 1420, revenue: 1704000 },
  { route: "Chennai-Hyderabad", bookings: 1280, revenue: 2176000 }
];

export const PopularRoutesChart = () => {
  return (
    <Card className="backdrop-blur-md bg-card/80 border-border/50 p-6">
      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-bold">Popular Routes Analysis</h3>
          <p className="text-sm text-muted-foreground">Top 5 routes by booking volume</p>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="route" 
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '11px' }}
              angle={-15}
              textAnchor="end"
              height={80}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: '12px' }}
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
            <Bar 
              dataKey="bookings" 
              fill="hsl(var(--accent))" 
              radius={[8, 8, 0, 0]}
              name="Total Bookings"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
