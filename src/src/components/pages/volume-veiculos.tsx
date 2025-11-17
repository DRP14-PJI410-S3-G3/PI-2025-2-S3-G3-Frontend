import { useState, useEffect } from "react";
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

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

async function fetchHourlyAverages(startDate: string, endDate: string) {
  const response = await fetch(`${API_BASE_URL}/vehicles/hourly-average?start_date=${startDate}&end_date=${endDate}`);
  const data = await response.json();

  return data;
}

async function fetchWeeklyAverages(startDate: string, endDate: string) {
  const response = await fetch(`${API_BASE_URL}/vehicles/weekly-average?start_date=${startDate}&end_date=${endDate}`);
  const data = await response.json();

  return data;
}

async function fetchDailyAverages(startDate: string, endDate: string) {
  const response = await fetch(`${API_BASE_URL}/vehicles/daily-average?start_date=${startDate}&end_date=${endDate}`);
  const data = await response.json();

  return data;
}

async function fetchMonthlyAverages(startDate: string, endDate: string) {
  const response = await fetch(`${API_BASE_URL}/vehicles/monthly-average?start_date=${startDate}&end_date=${endDate}`);
  const data = await response.json();

  return data;
}

export function VolumeVeiculos() {

  const [startDate, setStartDate] = useState("2024-01-01");
  const [endDate, setEndDate] = useState("2024-12-31");
  const [hourlyData, setHourlyData] = useState([]);
  const [dailyData, setDailyData] = useState([]);
  const [weeklyData, setWeeklyData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);

  monthlyData

  useEffect(() => {
    if (startDate && endDate) {
      console.log(`Buscando dados de ${startDate} até ${endDate}`);
      fetchHourlyAverages(startDate, endDate).then(setHourlyData);
      fetchDailyAverages(startDate, endDate).then(setDailyData);
      fetchWeeklyAverages(startDate, endDate).then(setWeeklyData);
      fetchMonthlyAverages(startDate, endDate).then(setMonthlyData);
    }
  }, [startDate, endDate]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Níveis de Poluentes"
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
      />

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
                name="Hora"
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <YAxis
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
                dataKey="avg_light_vehicles"
                name="Leves"
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="avg_heavy_vehicles"
                name="Pesados"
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
                name="Dia"
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <YAxis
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
              <Bar dataKey="avg_light_vehicles" name="Leves" stackId="a" fill="hsl(var(--chart-1))" />
              <Bar dataKey="avg_heavy_vehicles" name="Pesados" stackId="a" fill="hsl(var(--chart-2))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Daily Comparison Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Evolução Mensal</CardTitle>
          <CardDescription>
            Comparação de volume de veículos no mês
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="day"
                name="Dia"
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <YAxis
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
              <Bar dataKey="avg_light_vehicles" name="Leves" stackId="a" fill="hsl(var(--chart-1))" />
              <Bar dataKey="avg_heavy_vehicles" name="Pesados" stackId="a" fill="hsl(var(--chart-2))" />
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
                name="Mês"
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <YAxis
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
              <Bar dataKey="avg_light_vehicles" name="Leves" stackId="a" fill="hsl(var(--chart-1))" />
              <Bar dataKey="avg_heavy_vehicles" name="Pesados" stackId="a" fill="hsl(var(--chart-2))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
