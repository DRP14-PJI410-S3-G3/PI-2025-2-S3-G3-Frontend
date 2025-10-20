import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Mock data for hourly average
const hourlyData = [
  { hour: "0h", CO: 0.4, NOx: 0.6, "PM 2,5": 0.3, "PM 10": 0.5 },
  { hour: "1h", CO: 0.35, NOx: 0.5, "PM 2,5": 0.25, "PM 10": 0.4 },
  { hour: "2h", CO: 0.3, NOx: 0.45, "PM 2,5": 0.2, "PM 10": 0.35 },
  { hour: "3h", CO: 0.25, NOx: 0.4, "PM 2,5": 0.2, "PM 10": 0.3 },
  { hour: "4h", CO: 0.25, NOx: 0.35, "PM 2,5": 0.2, "PM 10": 0.3 },
  { hour: "5h", CO: 0.3, NOx: 0.45, "PM 2,5": 0.25, "PM 10": 0.35 },
  { hour: "6h", CO: 0.5, NOx: 0.7, "PM 2,5": 0.45, "PM 10": 0.6 },
  { hour: "7h", CO: 0.75, NOx: 0.9, "PM 2,5": 0.65, "PM 10": 0.8 },
  { hour: "8h", CO: 0.9, NOx: 0.95, "PM 2,5": 0.8, "PM 10": 0.9 },
  { hour: "9h", CO: 0.85, NOx: 0.9, "PM 2,5": 0.75, "PM 10": 0.85 },
  { hour: "10h", CO: 0.75, NOx: 0.8, "PM 2,5": 0.65, "PM 10": 0.75 },
  { hour: "11h", CO: 0.7, NOx: 0.75, "PM 2,5": 0.6, "PM 10": 0.7 },
  { hour: "12h", CO: 0.65, NOx: 0.7, "PM 2,5": 0.55, "PM 10": 0.65 },
  { hour: "13h", CO: 0.6, NOx: 0.65, "PM 2,5": 0.5, "PM 10": 0.6 },
  { hour: "14h", CO: 0.55, NOx: 0.6, "PM 2,5": 0.45, "PM 10": 0.55 },
  { hour: "15h", CO: 0.5, NOx: 0.55, "PM 2,5": 0.4, "PM 10": 0.5 },
  { hour: "16h", CO: 0.55, NOx: 0.65, "PM 2,5": 0.45, "PM 10": 0.55 },
  { hour: "17h", CO: 0.7, NOx: 0.85, "PM 2,5": 0.6, "PM 10": 0.75 },
  { hour: "18h", CO: 0.85, NOx: 0.95, "PM 2,5": 0.75, "PM 10": 0.85 },
  { hour: "19h", CO: 0.8, NOx: 0.9, "PM 2,5": 0.7, "PM 10": 0.8 },
  { hour: "20h", CO: 0.65, NOx: 0.75, "PM 2,5": 0.55, "PM 10": 0.65 },
  { hour: "21h", CO: 0.55, NOx: 0.65, "PM 2,5": 0.45, "PM 10": 0.55 },
  { hour: "22h", CO: 0.5, NOx: 0.6, "PM 2,5": 0.4, "PM 10": 0.5 },
  { hour: "23h", CO: 0.45, NOx: 0.55, "PM 2,5": 0.35, "PM 10": 0.45 },
];

// Mock data for weekly comparison
const weeklyData = [
  { day: "Dom", CO: 0.7, NOx: 0.9, "PM 2,5": 0.6, "PM 10": 0.8 },
  { day: "Seg", CO: 1.2, NOx: 1.4, "PM 2,5": 1.0, "PM 10": 1.3 },
  { day: "Ter", CO: 1.3, NOx: 1.5, "PM 2,5": 1.1, "PM 10": 1.4 },
  { day: "Qua", CO: 1.2, NOx: 1.4, "PM 2,5": 1.0, "PM 10": 1.3 },
  { day: "Qui", CO: 1.25, NOx: 1.45, "PM 2,5": 1.05, "PM 10": 1.35 },
  { day: "Sex", CO: 1.35, NOx: 1.55, "PM 2,5": 1.15, "PM 10": 1.45 },
  { day: "Sáb", CO: 0.9, NOx: 1.1, "PM 2,5": 0.75, "PM 10": 1.0 },
];

// Mock data for monthly comparison
const monthlyData = [
  { month: "Jan", CO: 1.5, NOx: 1.9, "PM 2,5": 1.35, "PM 10": 1.7 },
  { month: "Fev", CO: 1.4, NOx: 1.8, "PM 2,5": 1.25, "PM 10": 1.6 },
  { month: "Mar", CO: 1.25, NOx: 1.65, "PM 2,5": 1.1, "PM 10": 1.5 },
  { month: "Abr", CO: 1.15, NOx: 1.5, "PM 2,5": 1.0, "PM 10": 1.4 },
  { month: "Mai", CO: 1.05, NOx: 1.4, "PM 2,5": 0.9, "PM 10": 1.25 },
  { month: "Jun", CO: 1.0, NOx: 1.3, "PM 2,5": 0.85, "PM 10": 1.15 },
  { month: "Jul", CO: 0.9, NOx: 1.2, "PM 2,5": 0.8, "PM 10": 1.05 },
  { month: "Ago", CO: 1.0, NOx: 1.35, "PM 2,5": 0.9, "PM 10": 1.2 },
  { month: "Set", CO: 1.2, NOx: 1.5, "PM 2,5": 1.05, "PM 10": 1.35 },
  { month: "Out", CO: 1.35, NOx: 1.7, "PM 2,5": 1.2, "PM 10": 1.55 },
  { month: "Nov", CO: 1.45, NOx: 1.85, "PM 2,5": 1.3, "PM 10": 1.65 },
  { month: "Dez", CO: 1.55, NOx: 1.95, "PM 2,5": 1.4, "PM 10": 1.75 },
];

export function NiveisPoluentes() {
  return (
    <div className="space-y-6">
      <PageHeader title="Níveis de Poluentes" />

      {/* Hourly Average Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Média de Poluentes por Hora</CardTitle>
          <CardDescription>
            Concentração média de poluentes ao longo do dia
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={hourlyData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="hour"
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <YAxis
                domain={[0, 1.2]}
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                  color: "hsl(var(--foreground))",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="CO"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="NOx"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="PM 2,5"
                stroke="hsl(var(--chart-3))"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="PM 10"
                stroke="hsl(var(--chart-4))"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Weekly Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Comparativo entre Dias das Semanas</CardTitle>
          <CardDescription>
            Comparação de níveis de poluentes por dia da semana
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={weeklyData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="day"
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <YAxis
                domain={[0, 1.6]}
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
                tickFormatter={(value) => value.toFixed(1)}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                  color: "hsl(var(--foreground))",
                }}
              />
              <Legend />
              <Bar dataKey="CO" stackId="a" fill="hsl(var(--chart-1))" />
              <Bar dataKey="NOx" stackId="a" fill="hsl(var(--chart-2))" />
              <Bar dataKey="PM 2,5" stackId="a" fill="hsl(var(--chart-3))" />
              <Bar dataKey="PM 10" stackId="a" fill="hsl(var(--chart-4))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Monthly Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Comparativo entre Meses</CardTitle>
          <CardDescription>
            Comparação de níveis de poluentes por mês
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="month"
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <YAxis
                domain={[0, 2]}
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
                tickFormatter={(value) => value.toFixed(1)}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                  color: "hsl(var(--foreground))",
                }}
              />
              <Legend />
              <Bar dataKey="CO" stackId="a" fill="hsl(var(--chart-1))" />
              <Bar dataKey="NOx" stackId="a" fill="hsl(var(--chart-2))" />
              <Bar dataKey="PM 2,5" stackId="a" fill="hsl(var(--chart-3))" />
              <Bar dataKey="PM 10" stackId="a" fill="hsl(var(--chart-4))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
