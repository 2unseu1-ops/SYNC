import { Link, useLocation } from "wouter";
import { Home, Calendar, Video, FolderOpen, CheckSquare } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: "홈", path: "/" },
    { icon: Calendar, label: "일정", path: "/calendar" },
    { icon: Video, label: "비디오", path: "/videos" },
    { icon: CheckSquare, label: "체크", path: "/checklist" },
    { icon: FolderOpen, label: "자료실", path: "/files" },
  ];

  return (
    <div className="min-h-screen w-full bg-[#F5F5F7] flex justify-center items-start md:items-center font-sans text-foreground selection:bg-primary/10">
      {/* Mobile App Container */}
      <div className="w-full md:w-[400px] md:h-[844px] bg-background md:rounded-[2rem] md:shadow-2xl overflow-hidden flex flex-col relative border border-border/40">
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto no-scrollbar pb-24">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 left-0 right-0 bg-background/80 backdrop-blur-xl border-t border-border/40 px-6 py-4 pb-8 md:pb-6 z-50">
          <div className="flex justify-between items-center">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.path;
              return (
                <Link key={item.path} href={item.path}>
                  <div className={cn(
                    "flex flex-col items-center gap-1 cursor-pointer transition-all duration-300",
                    isActive ? "text-primary" : "text-muted-foreground hover:text-primary/70"
                  )}>
                    <Icon 
                      size={24} 
                      strokeWidth={isActive ? 2 : 1.5} 
                      className={cn("transition-transform duration-300", isActive && "scale-110")}
                    />
                    <span className="text-[10px] font-medium tracking-tight">{item.label}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
