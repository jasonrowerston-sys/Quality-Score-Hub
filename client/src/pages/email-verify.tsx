
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Search, CheckCircle, XCircle, AlertCircle, Trash2 } from "lucide-react";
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
import { emailMockResult } from "@/lib/mock-data";

const formSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
});

export default function EmailVerify() {
  const [result, setResult] = useState<typeof emailMockResult | null>(null);
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setResult({ ...emailMockResult, sanitized_email: values.email });
      setLoading(false);
    }, 1500);
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-glow">Email Validation</h2>
        <p className="text-muted-foreground">Verify email addresses, detect disposable accounts, spam traps, and leaked credentials.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Input Column */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="glass-panel border-primary/20">
            <CardHeader>
              <CardTitle>Verify Email</CardTitle>
              <CardDescription>Check an email address for validity and risk</CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email Address</FormLabel>
                        <FormControl>
                          <Input placeholder="user@example.com" {...field} className="bg-secondary/50 border-input/50 focus:border-primary/50" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-[0_0_15px_-3px_hsl(var(--primary))]">
                    {loading ? "Validating..." : (
                      <>
                        <Search className="mr-2 h-4 w-4" /> Validate
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-2 space-y-6">
          {result ? (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              {/* Main Result */}
              <Card className="glass-panel overflow-hidden">
                 <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary to-transparent"></div>
                <CardHeader className="flex flex-row items-start justify-between">
                  <div>
                    <CardTitle className="text-xl flex items-center gap-2">
                      <Mail className="h-5 w-5 text-primary" />
                      {result.sanitized_email}
                    </CardTitle>
                    <CardDescription className="mt-1">
                      Validation Status
                    </CardDescription>
                  </div>
                  <Badge className="bg-green-500 hover:bg-green-600 text-white border-none px-4 py-1 text-sm">
                    DELIVERABLE
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-secondary/30 rounded-lg border border-border/50 space-y-2">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <CheckCircle className="h-4 w-4" /> Overall Score
                      </div>
                      <div className="text-2xl font-bold font-mono text-green-400">
                        {result.overall_score}/4
                      </div>
                      <div className="text-xs text-muted-foreground">High Quality</div>
                    </div>

                    <div className="p-4 bg-secondary/30 rounded-lg border border-border/50 space-y-2">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <AlertCircle className="h-4 w-4" /> Spam Trap
                      </div>
                      <div className="text-2xl font-bold font-mono text-yellow-500">
                        {result.spam_trap_score}
                      </div>
                      <div className="text-xs text-muted-foreground">Potential Risk</div>
                    </div>

                    <div className="p-4 bg-secondary/30 rounded-lg border border-border/50 space-y-2">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm">
                        <Trash2 className="h-4 w-4" /> Disposable
                      </div>
                      <div className="text-2xl font-bold font-mono text-red-500">
                        {result.disposable ? "YES" : "NO"}
                      </div>
                      <div className="text-xs text-muted-foreground">Temporary Email</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Advanced Details */}
              <div className="grid gap-4 md:grid-cols-2">
                <Card className="glass-panel">
                  <CardHeader>
                    <CardTitle className="text-base">Identity & Domain</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-border/30">
                      <span className="text-sm text-muted-foreground">First Name Inference</span>
                      <span className="font-mono">{result.first_name}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border/30">
                      <span className="text-sm text-muted-foreground">Domain Age</span>
                      <span className="font-mono">{result.domain_age.human}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border/30">
                      <span className="text-sm text-muted-foreground">SMTP Score</span>
                      <span className="font-mono">{result.smtp_score}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border/30">
                      <span className="text-sm text-muted-foreground">Catch All</span>
                      <span className="font-mono">{result.catch_all ? "Yes" : "No"}</span>
                    </div>
                  </CardContent>
                </Card>

                 <Card className="glass-panel border-red-500/20">
                  <CardHeader>
                    <CardTitle className="text-base text-red-400">Security Checks</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-border/30">
                      <span className="text-sm text-muted-foreground">Leaked Database</span>
                      <Badge variant="outline" className={result.leaked ? "border-red-500/50 text-red-500" : "border-green-500/50 text-green-500"}>
                        {result.leaked ? "FOUND" : "Clean"}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border/30">
                      <span className="text-sm text-muted-foreground">Honeypot Detected</span>
                      <Badge variant="outline" className="border-green-500/50 text-green-500">
                        Clean
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-border/30">
                      <span className="text-sm text-muted-foreground">Malicious Activity</span>
                      <Badge variant="outline" className="border-green-500/50 text-green-500">
                        None
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          ) : (
             <div className="h-full min-h-[400px] flex flex-col items-center justify-center glass-panel rounded-xl border-dashed border-2 border-border/50 text-muted-foreground">
              <div className="bg-secondary/50 p-6 rounded-full mb-4">
                <Mail className="h-10 w-10 opacity-50" />
              </div>
              <p>Enter an email address to perform a validation check.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
