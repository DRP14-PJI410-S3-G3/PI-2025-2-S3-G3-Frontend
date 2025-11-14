import { Home, Activity, Car } from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
  onNavigate?: () => void;
}

const menuItems = [
  {
    id: "status",
    label: "Status Atual",
    icon: Home,
  },
  {
    id: "poluentes",
    label: "Níveis de Poluentes",
    icon: Activity,
  },
  {
    id: "veiculos",
    label: "Volume de Veículos",
    icon: Car,
  },
];

export function Sidebar({
  currentPage,
  onPageChange,
  onNavigate,
}: SidebarProps) {
  const handleNavigation = (page: string) => {
    onPageChange(page);
    onNavigate?.();
  };

  return (
    <div className="flex h-full w-full flex-col bg-card">
      {/* Title */}
      <div className="border-b p-6 flex-shrink-0">
        <h1 className="text-xl font-bold text-foreground">
          Painel de Monitoramento Ambiental
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
