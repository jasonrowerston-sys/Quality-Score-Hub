
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Globe, Search, ShieldAlert, Lock, AlertOctagon } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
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
import { urlMockResult } from "@/lib/mock-data";

const formSchema = z.object({
  url: z.string().min(1, "URL is required").url("Invalid URL format"),
});

export default function UrlScanner() {
  const [result, setResult] = useState<typeof urlMockResult | null>(null);
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      url: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setResult({ ...urlMockResult, domain: new URL(values.url).hostname });
      setLoading(false);
    }, 2000); // Slightly longer load to feel "heavy"
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-glow">Malicious URL Scanner</h2>
        <p className="text-muted-foreground">Real-time phishing and malware detection for URLs and domains.</p>
      </div>

      <div className="space-y-6">
        <Card className="glass-panel border-primary/20">
          <CardContent className="pt-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex gap-4">
                <FormField
                  control={form.control}
                  name="url"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input placeholder="Enter URL to scan (e.g. http://suspicious-site.com/login)" {...field} className="h-12 text-lg font-mono bg-secondary/50 border-input/50 focus:border-primary/50" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="h-12 px-8 bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_-3px_hsl(var(--primary))]">
                  {loading ? "Scanning..." : "Scan URL"}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 grid gap-6 md:grid-cols-2">
            {/* Main Verdict */}
            <Card className="col-span-2 glass-panel border-red-500/30 bg-red-500/5">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl text-red-500 flex items-center gap-2">
                      <AlertOctagon className="h-6 w-6" />
                      MALICIOUS DETECTED
                    </CardTitle>
                    <CardDescription className="font-mono mt-1 text-red-400/80">
                      {result.domain}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold font-mono text-red-500">{result.risk_score}</div>
                    <div className="text-xs text-red-400 uppercase tracking-wider">Risk Score</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                 <Progress value={result.risk_score} className="h-3 bg-red-950" indicatorClassName="bg-red-600" />
                 <p className="mt-4 text-sm text-red-200">
                   This URL has been identified as high-risk. It matches known patterns for <strong>{result.category}</strong>.
                   Access is strongly discouraged.
                 </p>
              </CardContent>
            </Card>

            <Card className="glass-panel">
              <CardHeader>
                <CardTitle className="text-base">Threat Indicators</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 rounded bg-secondary/30 border border-border/50">
                  <span className="flex items-center gap-2 text-sm">
                    <ShieldAlert className="h-4 w-4 text-red-500" /> Phishing
                  </span>
                  <Badge variant="outline" className={result.phishing ? "border-red-500 text-red-500 bg-red-500/10" : ""}>
                    {result.phishing ? "DETECTED" : "Clean"}
                  </Badge>
                </div>
                <div className="flex justify-between items-center p-3 rounded bg-secondary/30 border border-border/50">
                  <span className="flex items-center gap-2 text-sm">
                    <Lock className="h-4 w-4 text-yellow-500" /> Malware
                  </span>
                  <Badge variant="outline" className={result.malware ? "border-red-500 text-red-500 bg-red-500/10" : "border-green-500 text-green-500 bg-green-500/10"}>
                    {result.malware ? "DETECTED" : "CLEAN"}
                  </Badge>
                </div>
                <div className="flex justify-between items-center p-3 rounded bg-secondary/30 border border-border/50">
                  <span className="flex items-center gap-2 text-sm">
                    <Globe className="h-4 w-4 text-blue-500" /> DNS Status
                  </span>
                  <Badge variant="outline" className={result.dns_valid ? "border-green-500 text-green-500 bg-green-500/10" : "border-red-500 text-red-500"}>
                    {result.dns_valid ? "RESOLVED" : "INVALID"}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-panel">
              <CardHeader>
                <CardTitle className="text-base">Server Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 font-mono text-sm">
                <div className="grid grid-cols-2 gap-y-2">
                  <span className="text-muted-foreground">IP Address</span>
                  <span className="text-right">{result.ip_address}</span>
                  
                  <span className="text-muted-foreground">Server Type</span>
                  <span className="text-right">{result.server}</span>
                  
                  <span className="text-muted-foreground">Content Type</span>
                  <span className="text-right">{result.content_type}</span>
                  
                  <span className="text-muted-foreground">Response Code</span>
                  <span className="text-right">{result.status_code}</span>
                  
                  <span className="text-muted-foreground">Page Size</span>
                  <span className="text-right">{(result.page_size / 1024).toFixed(2)} KB</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
