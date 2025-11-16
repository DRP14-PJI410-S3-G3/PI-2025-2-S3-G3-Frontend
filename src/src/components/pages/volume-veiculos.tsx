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
  { hour: "0h", Leves: 450, Pesados: 180 },
  { hour: "1h", Leves: 320, Pesados: 150 },
  { hour: "2h", Leves: 250, Pesados: 120 },
  { hour: "3h", Leves: 200, Pesados: 100 },
  { hour: "4h", Leves: 220, Pesados: 110 },
  { hour: "5h", Leves: 380, Pesados: 160 },
  { hour: "6h", Leves: 1200, Pesados: 450 },
  { hour: "7h", Leves: 2800, Pesados: 850 },
  { hour: "8h", Leves: 3500, Pesados: 950 },
  { hour: "9h", Leves: 3200, Pesados: 900 },
  { hour: "10h", Leves: 2600, Pesados: 750 },
  { hour: "11h", Leves: 2400, Pesados: 700 },
  { hour: "12h", Leves: 2200, Pesados: 650 },
  { hour: "13h", Leves: 2000, Pesados: 600 },
  { hour: "14h", Leves: 1900, Pesados: 580 },
  { hour: "15h", Leves: 1800, Pesados: 550 },
  { hour: "16h", Leves: 2100, Pesados: 620 },
  { hour: "17h", Leves: 3000, Pesados: 820 },
  { hour: "18h", Leves: 3600, Pesados: 920 },
  { hour: "19h", Leves: 3100, Pesados: 850 },
  { hour: "20h", Leves: 2300, Pesados: 680 },
  { hour: "21h", Leves: 1600, Pesados: 520 },
  { hour: "22h", Leves: 1100, Pesados: 380 },
  { hour: "23h", Leves: 700, Pesados: 250 },
];

// Mock data for weekly comparison
const weeklyData = [
  { day: "Dom", Leves: 2800, Pesados: 900 },
  { day: "Seg", Leves: 4200, Pesados: 1400 },
  { day: "Ter", Leves: 4500, Pesados: 1500 },
  { day: "Qua", Leves: 4400, Pesados: 1450 },
  { day: "Qui", Leves: 4450, Pesados: 1480 },
  { day: "Sex", Leves: 4600, Pesados: 1550 },
  { day: "Sáb", Leves: 3500, Pesados: 1150 },
];

// Mock data for month comparison
const monthData = [
  { day: "1", Leves: 4800, Pesados: 1600 },
  { day: "2", Leves: 4600, Pesados: 1550 },
  { day: "3", Leves: 4400, Pesados: 1500 },
  { day: "4", Leves: 4200, Pesados: 1450 },
  { day: "5", Leves: 4000, Pesados: 1400 },
  { day: "6", Leves: 3800, Pesados: 1350 },
  { day: "7", Leves: 3600, Pesados: 1300 },
  { day: "8", Leves: 3900, Pesados: 1380 },
  { day: "9", Leves: 4300, Pesados: 1480 },
  { day: "10", Leves: 4600, Pesados: 1550 },
  { day: "11", Leves: 4700, Pesados: 1580 },
  { day: "12", Leves: 4900, Pesados: 1650 },
  { day: "13", Leves: 4800, Pesados: 1600 },
  { day: "14", Leves: 4600, Pesados: 1550 },
  { day: "15", Leves: 4400, Pesados: 1500 },
  { day: "16", Leves: 4200, Pesados: 1450 },
  { day: "17", Leves: 4000, Pesados: 1400 },
  { day: "18", Leves: 3800, Pesados: 1350 },
  { day: "19", Leves: 3600, Pesados: 1300 },
  { day: "20", Leves: 3900, Pesados: 1380 },
  { day: "21", Leves: 4300, Pesados: 1480 },
  { day: "22", Leves: 4600, Pesados: 1550 },
  { day: "23", Leves: 4700, Pesados: 1580 },
  { day: "24", Leves: 4900, Pesados: 1650 },
  { day: "25", Leves: 4400, Pesados: 1500 },
  { day: "26", Leves: 4200, Pesados: 1450 },
  { day: "27", Leves: 4000, Pesados: 1400 },
  { day: "28", Leves: 3800, Pesados: 1350 },
  { day: "29", Leves: 3600, Pesados: 1300 },
  { day: "300", Leves: 3900, Pesados: 1380 }
];

// Mock data for monthly comparison
const monthlyData = [
  { month: "Jan", Leves: 4800, Pesados: 1600 },
  { month: "Fev", Leves: 4600, Pesados: 1550 },
  { month: "Mar", Leves: 4400, Pesados: 1500 },
  { month: "Abr", Leves: 4200, Pesados: 1450 },
  { month: "Mai", Leves: 4000, Pesados: 1400 },
  { month: "Jun", Leves: 3800, Pesados: 1350 },
  { month: "Jul", Leves: 3600, Pesados: 1300 },
  { month: "Ago", Leves: 3900, Pesados: 1380 },
  { month: "Set", Leves: 4300, Pesados: 1480 },
  { month: "Out", Leves: 4600, Pesados: 1550 },
  { month: "Nov", Leves: 4700, Pesados: 1580 },
  { month: "Dez", Leves: 4900, Pesados: 1650 },
];

export function VolumeVeiculos() {
  return (
    <div className="space-y-6">
      <PageHeader title="Volume de Veículos" />

      {/* Hourly Average Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Média de Veículos por Hora</CardTitle>
          <CardDescription>
            Volume médio de veículos ao longo do dia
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
                domain={[0, 5000]}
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
                dataKey="Leves"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="Pesados"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Weekly Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Comparativo entre Dias da Semana</CardTitle>
          <CardDescription>
            Comparação de volume de veículos por dia da semana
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
                domain={[0, 5000]}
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
              <Bar dataKey="Leves" stackId="a" fill="hsl(var(--chart-1))" />
              <Bar dataKey="Pesados" stackId="a" fill="hsl(var(--chart-2))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Monthly Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Evolução Mensal</CardTitle>
          <CardDescription>
            Comparação de volume de veículos no mês
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={monthData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="day"
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <YAxis
                domain={[0, 5000]}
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
              <Bar dataKey="Leves" stackId="a" fill="hsl(var(--chart-1))" />
              <Bar dataKey="Pesados" stackId="a" fill="hsl(var(--chart-2))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Monthly Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Comparativo entre Meses</CardTitle>
          <CardDescription>
            Comparação de volume de veículos por mês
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
                domain={[0, 5000]}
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
              <Bar dataKey="Leves" stackId="a" fill="hsl(var(--chart-1))" />
              <Bar dataKey="Pesados" stackId="a" fill="hsl(var(--chart-2))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
