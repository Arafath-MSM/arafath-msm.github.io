import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Gauge, Mail, ShieldCheck, ShoppingCart } from "lucide-react";

const WpSpeed = () => {
  const features = [
    "License for up to 5 WordPress/WooCommerce websites",
    "Downloadable WP-Speed Pro plugin file",
    "Performance-focused WooCommerce optimization",
    "Email support for installation and product issues",
  ];

  return (
    <section id="wp-speed" className="py-20 bg-subtle-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1">A Zyrace product</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-5">
              WP-Speed for{" "}
              <span className="bg-hero-gradient bg-clip-text text-transparent">WooCommerce Pro</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A digital WordPress plugin designed to help improve the performance of WooCommerce stores.
            </p>
          </div>

          <Card className="overflow-hidden border-border/50 shadow-strong bg-card-gradient">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
              <div className="p-8 md:p-12">
                <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-6">
                  <Gauge className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-3">5-Site License</h3>
                <p className="text-muted-foreground mb-8">
                  Each annual license covers use on up to five websites. The plugin is delivered digitally after successful payment.
                </p>
                <ul className="space-y-4">
                  {features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-8 md:p-12 bg-primary/5 border-t lg:border-t-0 lg:border-l border-border/50 flex flex-col justify-center">
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Annual subscription</p>
                <div className="text-5xl font-bold my-3">$149</div>
                <p className="text-sm font-medium mb-2">per year</p>
                <p className="text-sm text-muted-foreground mb-7">
                  Taxes may be calculated at checkout. Payment is processed securely by Paddle.
                </p>
                <Button asChild size="lg" className="w-full shadow-glow">
                  <a href="/pay/"><ShoppingCart className="mr-2 h-5 w-5" />Buy WP-Speed Pro</a>
                </Button>
                <a href="mailto:info@zyrace.com" className="mt-5 inline-flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                  <Mail className="h-4 w-4" />info@zyrace.com
                </a>
                <div className="flex items-center justify-center gap-2 mt-5 text-xs text-muted-foreground">
                  <ShieldCheck className="h-4 w-4" />Digital software product
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WpSpeed;
