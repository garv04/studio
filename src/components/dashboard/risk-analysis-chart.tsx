'use client';

import { TrendingUp } from 'lucide-react';
import { Bar, BarChart, XAxis, YAxis, Tooltip } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartData = [
  { month: 'January', riskScore: 186 },
  { month: 'February', riskScore: 305 },
  { month: 'March', riskScore: 237 },
  { month: 'April', riskScore: 273 },
  { month: 'May', riskScore: 209 },
  { month: 'June', riskScore: 214 },
];

const chartConfig = {
  riskScore: {
    label: 'Risk Score',
    color: 'hsl(var(--primary))',
  },
};

export function RiskAnalysisChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Risk Score Over Time</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <BarChart accessibilityLayer data={chartData}>
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              fontSize={12}
            />
            <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                fontSize={12}
             />
             <Tooltip cursor={false} content={<ChartTooltipContent />} />
            <Bar dataKey="riskScore" fill="var(--color-riskScore)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 font-medium leading-none">
          Risk score trending upwards by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Showing average risk score for the last 6 months
        </div>
      </CardFooter>
    </Card>
  );
}
