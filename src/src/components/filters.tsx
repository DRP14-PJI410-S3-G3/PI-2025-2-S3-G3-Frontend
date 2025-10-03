import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar, Filter, X } from "lucide-react";

interface FiltersProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedTimeRange: string;
  setSelectedTimeRange: (range: string) => void;
  onClearFilters: () => void;
}

export function Filters({
  selectedCategory,
  setSelectedCategory,
  selectedTimeRange,
  setSelectedTimeRange,
  onClearFilters,
}: FiltersProps) {
  const hasFilters = selectedCategory !== "all" || selectedTimeRange !== "all";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Filter className="h-5 w-5" />
          Filtros
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Categoria de Poluente</label>
            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione a categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Categorias</SelectItem>
                <SelectItem value="atmosferico">Atmosférico</SelectItem>
                <SelectItem value="hidrico">Hídrico</SelectItem>
                <SelectItem value="solo">Solo</SelectItem>
                <SelectItem value="sonoro">Sonoro</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Período</label>
            <Select
              value={selectedTimeRange}
              onValueChange={setSelectedTimeRange}
            >
              <SelectTrigger>
                <Calendar className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Selecione o período" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todo o Período</SelectItem>
                <SelectItem value="today">Hoje</SelectItem>
                <SelectItem value="week">Esta Semana</SelectItem>
                <SelectItem value="month">Este Mês</SelectItem>
                <SelectItem value="quarter">Este Trimestre</SelectItem>
                <SelectItem value="year">Este Ano</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {hasFilters && (
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Filtros ativos:
              </span>
              <div className="flex gap-1">
                {selectedCategory !== "all" && (
                  <Badge variant="secondary" className="text-xs">
                    Categoria: {selectedCategory}
                  </Badge>
                )}
                {selectedTimeRange !== "all" && (
                  <Badge variant="secondary" className="text-xs">
                    Período: {selectedTimeRange}
                  </Badge>
                )}
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={onClearFilters}
              className="text-xs"
            >
              <X className="h-3 w-3 mr-1" />
              Limpar Tudo
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
