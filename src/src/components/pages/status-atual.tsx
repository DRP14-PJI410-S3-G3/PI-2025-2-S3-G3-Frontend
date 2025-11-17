import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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

// Mock data for forecast
const forecastData = [
  { hour: "+1h", CO: 2.3, NOx: 12.8, "PM 2,5": 1.6, "PM 10": 15.1 },
  { hour: "+2h", CO: 2.6, NOx: 12.8, "PM 2,5": 1.8, "PM 10": 8.1 },
  { hour: "+3h", CO: 3, NOx: 15.2, "PM 2,5": 2, "PM 10": 10 },
];

// Mock data for weekly comparison
const weeklyData = [
  { day: "D -5", CO: 12.9, NOx: 7.8, "PM 2,5": 1.6, "PM 10": 2.3 },
  { day: "D -4", CO: 29.2, NOx: 23.9, "PM 2,5": 2.9, "PM 10": 5.8 },
  { day: "D -3", CO: 12.3, NOx: 10.1, "PM 2,5": 3.2, "PM 10": 4.7 },
  { day: "D -2", CO: 13.6, NOx: 10.8, "PM 2,5": 2.8, "PM 10": 5.2 },
  { day: "D -1", CO: 14.8, NOx: 10.0, "PM 2,5": 2.5, "PM 10": 5.0 },
];

export function StatusAtual() {
  
  type AirQualityStatus = {
    statusText: string;
    colorClass: string;
  };

  const getAirQualityInfo = (aqiValue: number): AirQualityStatus => {
    const aqi = Number(aqiValue);
    let statusText: string;
    let colorClass: string;

    if (aqi >= 0 && aqi <= 50) {
      statusText = "Boa";
      colorClass = "bg-green-500 hover:bg-green-500/80";
    }

    else if (aqi <= 100) {
      statusText = "Moderada";
      colorClass = "bg-yellow-500 hover:bg-yellow-500/80";
    }
    else if (aqi <= 150) {
      statusText = "Insatisfatória para Grupos Sensíveis";
      colorClass = "bg-orange-500 hover:bg-orange-500/80";
    } 
    else if (aqi <= 200) {
      statusText = "Insatisfatória";
      colorClass = "bg-red-500 hover:bg-red-500/80";
    }
    else if (aqi <= 300) {
      statusText = "Muito Insatisfatória";
      colorClass = "bg-purple-600 hover:bg-purple-600/80";
    }
    else if (aqi <= 500) {
      statusText = "Perigosa";
      colorClass = "bg-slate-800 hover:bg-slate-800/80";
    }
    else {
      statusText = "Indefinido";
      colorClass = "bg-gray-500 hover:bg-gray-500/80";
    }

    return { statusText, colorClass };
  };

  // Mock data - replace with actual data from your API
  const exceedLimitProbability = 2.56; // Percentage
  const aqiReading = 40;
  const airQuality = getAirQualityInfo(aqiReading);

  return (
    <div className="space-y-6">
      <PageHeader title="Status Atual" showPeriodPicker={false} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Qualidade do ar agora</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge className={`${airQuality.colorClass} text-white text-xl px-6 py-2`}
            >
              {airQuality.statusText}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">
              Possibilidade de ultrapassar limites em breve
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-foreground">
              {exceedLimitProbability}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Hourly Average Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">
            Previsão para as próximas horas de poluentes
          </CardTitle>
          <CardDescription>
            Concentração prevista de poluentes com base no fluxo de carros
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={forecastData}>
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

      {/* Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Histórico Recente <small>(Média Diária)</small></CardTitle>
          <CardDescription>
            Comparação de níveis de poluentes com os últimos 5 dias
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
    </div>
  );
}
