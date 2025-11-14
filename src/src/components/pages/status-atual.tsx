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
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Mock data for forecast
const forecastData = [
  { time: "12h", probability: 15 },
  { time: "13h", probability: 18 },
  { time: "14h", probability: 22 },
  { time: "15h", probability: 28 },
  { time: "16h", probability: 35 },
  { time: "17h", probability: 42 },
  { time: "18h", probability: 48 },
  { time: "19h", probability: 45 },
  { time: "20h", probability: 38 },
  { time: "21h", probability: 32 },
  { time: "22h", probability: 25 },
  { time: "23h", probability: 20 },
];

export function StatusAtual() {
  // Mock data - replace with actual data from your API
  const airQualityStatus = "BOA"; // Options: BOA, MÉDIA, RUIM, PÉSSIMA
  const exceedLimitProbability = 15; // Percentage

  const getStatusColor = (status: string) => {
    switch (status) {
      case "BOA":
        return "bg-green-500 hover:bg-green-500/80";
      case "MÉDIA":
        return "bg-yellow-500 hover:bg-yellow-500/80";
      case "RUIM":
        return "bg-orange-500 hover:bg-orange-500/80";
      case "PÉSSIMA":
        return "bg-red-500 hover:bg-red-500/80";
      default:
        return "bg-gray-500 hover:bg-gray-500/80";
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Status Atual" showPeriodPicker={false} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Qualidade do ar agora</CardTitle>
          </CardHeader>
          <CardContent>
            <Badge
              className={`${getStatusColor(
                airQualityStatus
              )} text-white text-xl px-6 py-2`}
            >
              {airQualityStatus}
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

      <Card>
        <CardHeader>
          <CardTitle className="text-lg sm:text-xl">
            Previsão para as próximas horas
          </CardTitle>
          <CardDescription>
            Probabilidade de ultrapassar limites de qualidade do ar
          </CardDescription>
        </CardHeader>
        <CardContent className="px-2 sm:px-6">
          <ResponsiveContainer
            width="100%"
            height={300}
            className="sm:h-[350px]"
          >
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="time"
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
              />
              <YAxis
                domain={[0, 100]}
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
                label={{ value: "%", angle: -90, position: "insideLeft" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                  color: "hsl(var(--foreground))",
                }}
                formatter={(value) => [`${value}%`, "Probabilidade"]}
              />
              <Legend wrapperStyle={{ fontSize: "14px" }} />
              <Line
                type="monotone"
                dataKey="probability"
                name="Probabilidade"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
