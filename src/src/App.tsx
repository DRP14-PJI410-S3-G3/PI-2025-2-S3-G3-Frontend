import { useState } from "react";
import { Menu } from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { StatusAtual } from "@/components/pages/status-atual";
import { NiveisPoluentes } from "@/components/pages/niveis-poluentes";
import { VolumeVeiculos } from "@/components/pages/volume-veiculos";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

function App() {
  const [currentPage, setCurrentPage] = useState("status");
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:fixed lg:left-0 lg:top-0 lg:flex lg:h-screen lg:w-64 lg:flex-col lg:border-r lg:overflow-y-auto">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      </aside>

      {/* Mobile Header with Menu */}
      <div className="fixed top-0 left-0 right-0 z-40 flex items-center gap-4 border-b bg-background px-4 py-3 lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <Sidebar
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              onNavigate={() => setOpen(false)}
            />
          </SheetContent>
        </Sheet>
        <h1 className="text-lg font-semibold text-foreground">
          Monitoramento Ambiental
        </h1>
      </div>

      {/* Main Content */}
      <main className="flex-1 w-full pt-16 lg:pt-0 lg:ml-64">
        <div className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
          {currentPage === "status" && <StatusAtual />}
          {currentPage === "poluentes" && <NiveisPoluentes />}
          {currentPage === "veiculos" && <VolumeVeiculos />}
        </div>
      </main>
    </div>
  );
}

export default App;
