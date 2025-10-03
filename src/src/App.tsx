import { useState } from "react";
import { Header } from "@/components/header";
import { Filters } from "@/components/filters";
import { Charts } from "@/components/charts";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTimeRange, setSelectedTimeRange] = useState("all");

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleClearFilters = () => {
    setSelectedCategory("all");
    setSelectedTimeRange("all");
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        isLoggedIn={isLoggedIn}
        onLogin={handleLogin}
        onLogout={handleLogout}
        userEmail="demo@example.com"
      />

      <main className="container mx-auto px-6 py-8">
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">
              Painel de Monitoramento Ambiental
            </h2>
            <p className="text-muted-foreground">
              Bem-vindo ao sistema de monitoramento de poluentes. Acompanhe as
              métricas ambientais da região.
            </p>
          </div>

          <Filters
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            selectedTimeRange={selectedTimeRange}
            setSelectedTimeRange={setSelectedTimeRange}
            onClearFilters={handleClearFilters}
          />

          {isLoggedIn ? (
            <Charts />
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="max-w-md">
                <h3 className="text-2xl font-semibold mb-4">
                  Faça Login para Visualizar os Dados
                </h3>
                <p className="text-muted-foreground mb-6">
                  Você precisa estar logado para acessar o painel de
                  monitoramento ambiental e visualizar os gráficos.
                </p>
                <button
                  onClick={handleLogin}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                >
                  Entrar para Continuar
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
