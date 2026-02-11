
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Shield, Search, Globe, Server, AlertTriangle } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { proxyMockResult } from "@/lib/mock-data";

const formSchema = z.object({
  ip: z.string().min(1, "IP Address is required").ip({ version: "v4", message: "Invalid IPv4 address" }),
});

export default function ProxyCheck() {
  const [result, setResult] = useState<typeof proxyMockResult | null>(null);
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ip: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setResult({ ...proxyMockResult, ip: values.ip });
      setLoading(false);
    }, 1500);
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-glow">Proxy & VPN Detection</h2>
        <p className="text-muted-foreground">Analyze IP addresses to detect proxies, VPNs, Tor nodes, and high-risk connections.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Input Column */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="glass-panel border-primary/20">
            <CardHeader>
              <CardTitle>New Scan</CardTitle>
              <CardDescription>Enter an IP address to analyze</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="ip"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>IP Address</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. 185.23.12.1" {...field} className="font-mono bg-secondary/50 border-input/50 focus:border-primary/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-[0_0_15px_-3px_hsl(var(--primary))]">
                    {loading ? "Scanning..." : (
                      <>
                        <Search className="mr-2 h-4 w-4" /> Analyze IP
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
            <CardFooter className="bg-secondary/20 p-4 border-t border-border/50">
              <p className="text-xs text-muted-foreground text-center w-full">
                Uses IPQualityScore Proxy Detection API v2
              </p>
            </CardFooter>
          </Card>

          <Card className="glass-panel">
            <CardHeader>
              <CardTitle className="text-sm">Recent Scans</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {[
                { ip: "192.168.1.1", risk: "Low", time: "2m ago" },
                { ip: "45.33.22.11", risk: "High", time: "15m ago" },
                { ip: "103.22.11.5", risk: "Medium", time: "1h ago" },
              ].map((scan, i) => (
                <div key={i} className="flex items-center justify-between p-2 rounded bg-secondary/30 text-sm border border-transparent hover:border-border/50 transition-all cursor-pointer">
                  <span className="font-mono text-muted-foreground">{scan.ip}</span>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={scan.risk === "High" ? "text-red-500 border-red-500/20" : scan.risk === "Medium" ? "text-yellow-500 border-yellow-500/20" : "text-green-500 border-green-500/20"}>
                      {scan.risk}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              {/* Score Card */}
              <Card className="glass-panel border-primary/20 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl flex items-center gap-2">
                        <Server className="h-5 w-5 text-primary" />
                        {result.ip}
                      </CardTitle>
                      <CardDescription className="font-mono mt-1">
                        {result.organization} • {result.country_code}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold font-mono text-red-500">{result.fraud_score}</div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider">Fraud Score</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Risk Level</span>
                        <span className="text-red-500 font-bold">CRITICAL</span>
                      </div>
                      <Progress value={result.fraud_score} className="h-2 bg-secondary" indicatorClassName="bg-gradient-to-r from-yellow-500 to-red-600" />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-3 bg-secondary/30 rounded border border-border/50 flex flex-col items-center justify-center text-center gap-2 hover:bg-secondary/50 transition-colors">
                        <Shield className={`h-6 w-6 ${result.vpn ? "text-red-500" : "text-muted-foreground"}`} />
                        <span className="text-xs font-medium text-muted-foreground uppercase">VPN Detected</span>
                        <span className={`font-bold ${result.vpn ? "text-red-400" : "text-green-400"}`}>{result.vpn ? "YES" : "NO"}</span>
                      </div>
                      <div className="p-3 bg-secondary/30 rounded border border-border/50 flex flex-col items-center justify-center text-center gap-2 hover:bg-secondary/50 transition-colors">
                        <Globe className={`h-6 w-6 ${result.tor ? "text-red-500" : "text-muted-foreground"}`} />
                        <span className="text-xs font-medium text-muted-foreground uppercase">Tor Node</span>
                        <span className={`font-bold ${result.tor ? "text-red-400" : "text-green-400"}`}>{result.tor ? "YES" : "NO"}</span>
                      </div>
                      <div className="p-3 bg-secondary/30 rounded border border-border/50 flex flex-col items-center justify-center text-center gap-2 hover:bg-secondary/50 transition-colors">
                        <Server className={`h-6 w-6 ${result.proxy ? "text-red-500" : "text-muted-foreground"}`} />
                        <span className="text-xs font-medium text-muted-foreground uppercase">Proxy</span>
                        <span className={`font-bold ${result.proxy ? "text-red-400" : "text-green-400"}`}>{result.proxy ? "YES" : "NO"}</span>
                      </div>
                      <div className="p-3 bg-secondary/30 rounded border border-border/50 flex flex-col items-center justify-center text-center gap-2 hover:bg-secondary/50 transition-colors">
                        <AlertTriangle className={`h-6 w-6 ${result.recent_abuse ? "text-red-500" : "text-muted-foreground"}`} />
                        <span className="text-xs font-medium text-muted-foreground uppercase">Abuse History</span>
                        <span className={`font-bold ${result.recent_abuse ? "text-red-400" : "text-green-400"}`}>{result.recent_abuse ? "FOUND" : "NONE"}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Detail Grid */}
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="glass-panel">
                  <CardHeader>
                    <CardTitle className="text-base">Location Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-y-4 text-sm">
                      <div className="text-muted-foreground">Country</div>
                      <div className="font-mono text-right flex items-center justify-end gap-2">
                        {result.country_code} <span className="text-xl">🇷🇺</span>
                      </div>
                      
                      <div className="text-muted-foreground">Region</div>
                      <div className="font-mono text-right">{result.region}</div>
                      
                      <div className="text-muted-foreground">City</div>
                      <div className="font-mono text-right">{result.city}</div>
                      
                      <div className="text-muted-foreground">Timezone</div>
                      <div className="font-mono text-right">{result.timezone}</div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-panel">
                  <CardHeader>
                    <CardTitle className="text-base">Connection Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-y-4 text-sm">
                      <div className="text-muted-foreground">ISP</div>
                      <div className="font-mono text-right truncate" title={result.ISP}>{result.ISP}</div>
                      
                      <div className="text-muted-foreground">ASN</div>
                      <div className="font-mono text-right">AS{result.ASN}</div>
                      
                      <div className="text-muted-foreground">Host</div>
                      <div className="font-mono text-right truncate text-xs" title={result.host}>{result.host}</div>
                      
                      <div className="text-muted-foreground">Connection Type</div>
                      <div className="font-mono text-right text-primary">{result.connection_type}</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
            <div className="h-full min-h-[400px] flex flex-col items-center justify-center glass-panel rounded-xl border-dashed border-2 border-border/50 text-muted-foreground">
              <div className="bg-secondary/50 p-6 rounded-full mb-4">
                <Search className="h-10 w-10 opacity-50" />
              </div>
              <p>Enter an IP address to see detailed intelligence.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
