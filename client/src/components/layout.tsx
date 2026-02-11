
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Shield, 
  Mail, 
  Globe, 
  Smartphone, 
  FileSearch, 
  Settings,
  Menu,
  Bell,
  Search,
  Fingerprint
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger 
} from "@/components/ui/sheet";
import { 
  Avatar, 
  AvatarFallback, 
  AvatarImage 
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Proxy Detection", icon: Shield, href: "/proxy" },
  { label: "Email Validation", icon: Mail, href: "/email" },
  { label: "URL Scanner", icon: Globe, href: "/url" },
  { label: "Device Fingerprint", icon: Smartphone, href: "/device" },
  { label: "Malware Scanner", icon: FileSearch, href: "/malware" },
  { label: "Settings", icon: Settings, href: "/settings" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const NavContent = () => (
    <div className="flex flex-col h-full bg-sidebar border-r border-sidebar-border">
      <div className="p-6 flex items-center gap-2 border-b border-sidebar-border">
        <div className="h-8 w-8 rounded bg-primary/20 flex items-center justify-center text-primary">
          <Fingerprint className="h-5 w-5" />
        </div>
        <div>
          <h1 className="font-bold text-lg tracking-tight text-foreground">IPQS Intel</h1>
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest">Cyber Dashboard</p>
        </div>
      </div>

      <div className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <a
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 group
                  ${isActive 
                    ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_15px_-3px_rgba(6,182,212,0.2)]" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
              >
                <item.icon className={`h-4 w-4 ${isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"}`} />
                {item.label}
              </a>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <div className="bg-card/50 rounded-lg p-3 border border-border/50 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">API USAGE</span>
            <Badge variant="outline" className="text-[10px] h-4 bg-primary/10 text-primary border-primary/20">PRO</Badge>
          </div>
          <div className="w-full bg-secondary h-1.5 rounded-full overflow-hidden mb-1">
            <div className="bg-primary h-full w-[65%] rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]"></div>
          </div>
          <p className="text-[10px] text-muted-foreground text-right">3,250 / 5,000 reqs</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 fixed inset-y-0 z-50">
        <NavContent />
      </aside>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-md border-b border-border z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-primary/20 flex items-center justify-center text-primary">
            <Fingerprint className="h-5 w-5" />
          </div>
          <span className="font-bold">IPQS Intel</span>
        </div>
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 border-r border-sidebar-border">
            <NavContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 min-h-screen flex flex-col pt-16 md:pt-0">
        <header className="h-16 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-40 px-6 flex items-center justify-between hidden md:flex">
          <div className="flex items-center gap-4 w-full max-w-md">
            <div className="relative w-full group">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input 
                placeholder="Global Search (IP, Email, URL, Hash)..." 
                className="pl-9 bg-secondary/50 border-border/50 focus:bg-background focus:border-primary/50 transition-all"
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-red-500 border-2 border-background animate-pulse"></span>
            </Button>
            <div className="flex items-center gap-3 pl-4 border-l border-border/50">
              <div className="text-right hidden lg:block">
                <p className="text-sm font-medium leading-none">Admin User</p>
                <p className="text-xs text-muted-foreground mt-1">admin@ipqs-intel.com</p>
              </div>
              <Avatar className="h-9 w-9 border border-primary/20 ring-2 ring-transparent hover:ring-primary/20 transition-all cursor-pointer">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <div className="flex-1 p-6 md:p-8 overflow-x-hidden">
          <div className="max-w-7xl mx-auto w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
