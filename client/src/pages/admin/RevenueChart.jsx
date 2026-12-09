import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartConfig = {
  membershipRevenue: {
    label: 'Membership Revenue',
    color: 'var(--chart-1)',
  },
  bookingRevenue: {
    label: 'Booking Revenue',
    color: 'var(--chart-2)',
  },
};

function RevenueChart({ data = [] }) {
  return (
    <ChartContainer config={chartConfig} className="h-50 w-full">
      <BarChart data={data}>
        <CartesianGrid vertical={false} stroke="#808080" />
        <XAxis
          dataKey="day"
          tickLine={false}
          tickMargin={10}
          axisLine={true}
          tickFormatter={(value) => value.replace('Day ', '')}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar
          dataKey="membershipRevenue"
          fill="var(--color-membershipRevenue)"
          radius={4}
        />
        <Bar
          dataKey="bookingRevenue"
          fill="var(--color-bookingRevenue)"
          radius={4}
        />
      </BarChart>
    </ChartContainer>
  );
}

export default RevenueChart;
