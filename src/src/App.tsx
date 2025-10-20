import { useState } from "react";
import { Sidebar } from "@/components/sidebar";

function App() {
  const [currentPage, setCurrentPage] = useState("status");

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      
      <main className="flex-1 p-8">
        <div className="mx-auto max-w-7xl">
          {currentPage === "status" && (
            <div>
              <h2 className="text-3xl font-bold mb-4">Status Atual</h2>
              <p className="text-muted-foreground">Conteúdo da página de status atual.</p>
            </div>
          )}
          
          {currentPage === "poluentes" && (
            <div>
              <h2 className="text-3xl font-bold mb-4">Níveis de Poluentes</h2>
              <p className="text-muted-foreground">Conteúdo da página de níveis de poluentes.</p>
            </div>
          )}
          
          {currentPage === "veiculos" && (
            <div>
              <h2 className="text-3xl font-bold mb-4">Volume de Veículos</h2>
              <p className="text-muted-foreground">Conteúdo da página de volume de veículos.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
