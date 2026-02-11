
import { useState, useEffect } from "react";
import { 
  Key, 
  Eye, 
  EyeOff, 
  Save, 
  CheckCircle,
  Smartphone,
  Info
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function SettingsPage() {
  const [apiKey, setApiKey] = useState("");
  const [showKey, setShowKey] = useState(false);
  const [saved, setSaved] = useState(false);

  // Load from localStorage on mount (mock persistence)
  useEffect(() => {
    const stored = localStorage.getItem("ipqs_api_key");
    if (stored) setApiKey(stored);
  }, []);

  const handleSave = () => {
    localStorage.setItem("ipqs_api_key", apiKey);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-glow">Settings & Configuration</h2>
        <p className="text-muted-foreground">Manage your IPQualityScore API keys and general preferences.</p>
      </div>

      <Card className="glass-panel border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="h-5 w-5 text-primary" /> API Configuration
          </CardTitle>
          <CardDescription>
            Your secret API key is required to access IPQS endpoints.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="api-key">Private API Key</Label>
            <div className="relative">
              <Input 
                id="api-key"
                type={showKey ? "text" : "password"}
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Enter your IPQS API Key..."
                className="pr-10 font-mono bg-secondary/50"
              />
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute right-0 top-0 h-full text-muted-foreground hover:text-foreground"
                onClick={() => setShowKey(!showKey)}
              >
                {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
            <p className="text-[10px] text-muted-foreground">
              You can find your API key in the <a href="https://www.ipqualityscore.com/user/settings" target="_blank" className="text-primary hover:underline">IPQS Dashboard</a>.
            </p>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between bg-secondary/20 border-t border-border/50 px-6 py-4">
          <div className="text-xs text-muted-foreground flex items-center gap-2">
            {saved && <span className="text-green-500 flex items-center gap-1"><CheckCircle className="h-3 w-3" /> Saved successfully</span>}
          </div>
          <Button onClick={handleSave} className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Save className="mr-2 h-4 w-4" /> Save Changes
          </Button>
        </CardFooter>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="glass-panel">
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
              <Smartphone className="h-5 w-5 text-purple-500" /> Mobile SDK
            </CardTitle>
            <CardDescription>Configure mobile device fingerprinting behavior.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Active Fingerprinting</Label>
                <p className="text-xs text-muted-foreground">Collect signals proactively</p>
              </div>
              <Switch />
            </div>
            <Separator className="bg-border/50" />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">GPS Location</Label>
                <p className="text-xs text-muted-foreground">Request geolocation permission</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
        
        <Card className="glass-panel border-yellow-500/20">
          <CardHeader>
            <CardTitle className="text-yellow-500">System Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">API Status</span>
                <span className="text-green-500 font-mono">ONLINE</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Credit Balance</span>
                <span className="text-foreground font-mono">1,750 / 5,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Plan</span>
                <span className="text-primary font-mono font-bold">PROFESSIONAL</span>
              </div>
            </div>
            <Alert className="mt-4 bg-yellow-500/10 border-yellow-500/30 text-yellow-500">
              <Info className="h-4 w-4" />
              <AlertTitle>Low Balance Warning</AlertTitle>
              <AlertDescription className="text-xs opacity-90">
                You have used 65% of your monthly credits.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
