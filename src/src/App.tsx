import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { StatusAtual } from "@/components/pages/status-atual";
import { NiveisPoluentes } from "@/components/pages/niveis-poluentes";
import { VolumeVeiculos } from "@/components/pages/volume-veiculos";

function App() {
  const [currentPage, setCurrentPage] = useState("status");

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />

      <main className="flex-1 p-8 ml-64">
        <div className="mx-auto max-w-7xl">
          {currentPage === "status" && <StatusAtual />}
          {currentPage === "poluentes" && <NiveisPoluentes />}
          {currentPage === "veiculos" && <VolumeVeiculos />}
        </div>
      </main>
    </div>
  );
}

export default App;
