'use client';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Star, Users, Zap, Rocket, TrendingUp, Shield } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function Hero() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ACTION_PLACEHOLDER_START
  const handlePrimaryAction = () => {
    router.push('/'); // Navigate to home for demo purposes
  };

  const handleSecondaryAction = () => {
    setIsModalOpen(true); // Open demo video modal
  };

  const handleBadgeAction = () => {
    router.push('/'); // Navigate to home for updates
  };
  // ACTION_PLACEHOLDER_END

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="absolute top-20 left-20 size-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 size-96 bg-accent/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-32 lg:pb-28">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <button
              onClick={handleBadgeAction}
              className="inline-flex items-center px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary hover:bg-primary/20 transition-colors cursor-pointer"
              data-action-type="badge-link"
            >
              <Rocket className="size-4 mr-2" />
              Series A Funded: $15M to Scale Innovation
              <ArrowRight className="ml-2 size-4" />
            </button>
          </div>

          {/* Main Content */}
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
              Transform Ideas Into
              <span className="block bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Market-Ready Solutions
              </span>
              In Record Time
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
              InnovateTech's AI-powered platform helps startups and enterprises build, deploy, and
              scale breakthrough products 10x faster with zero-code automation and intelligent
              workflows.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button
                size="lg"
                className="group text-base px-8 bg-primary hover:bg-primary/90"
                onClick={handlePrimaryAction}
                data-action-type="primary-cta"
              >
                Launch Your MVP Today
                <Rocket className="ml-2 size-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="group text-base px-8 border-primary/20 hover:bg-primary/5"
                onClick={handleSecondaryAction}
                data-action-type="secondary-cta"
              >
                <Play className="mr-2 size-5 transition-transform group-hover:scale-110" />
                See Platform Demo
              </Button>
            </div>

            {/* Social Proof */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-muted-foreground mb-16">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <div className="size-8 rounded-full bg-gradient-to-br from-primary to-primary/60 border-2 border-background flex items-center justify-center">
                    <span className="text-xs font-bold text-background">Y</span>
                  </div>
                  <div className="size-8 rounded-full bg-gradient-to-br from-accent to-accent/60 border-2 border-background flex items-center justify-center">
                    <span className="text-xs font-bold text-background">A</span>
                  </div>
                  <div className="size-8 rounded-full bg-gradient-to-br from-secondary to-secondary/60 border-2 border-background flex items-center justify-center">
                    <span className="text-xs font-bold text-background">T</span>
                  </div>
                </div>
                <span className="ml-2">
                  <Users className="inline size-4 mr-1" />
                  2,500+ startups launched
                </span>
              </div>

              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-4 fill-primary text-primary" />
                ))}
                <span className="ml-2">4.8/5 from Product Hunt</span>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16">
              <div className="text-center">
                <div className="size-12 mx-auto mb-3 rounded-full bg-primary/10 flex items-center justify-center">
                  <TrendingUp className="size-6 text-primary" />
                </div>
                <div className="text-2xl font-bold text-foreground">10x</div>
                <div className="text-sm text-muted-foreground">Faster Development</div>
              </div>
              <div className="text-center">
                <div className="size-12 mx-auto mb-3 rounded-full bg-accent/10 flex items-center justify-center">
                  <Shield className="size-6 text-accent" />
                </div>
                <div className="text-2xl font-bold text-foreground">99.9%</div>
                <div className="text-sm text-muted-foreground">Platform Uptime</div>
              </div>
              <div className="text-center">
                <div className="size-12 mx-auto mb-3 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Rocket className="size-6 text-secondary" />
                </div>
                <div className="text-2xl font-bold text-foreground">$2.1B</div>
                <div className="text-sm text-muted-foreground">Customer Valuations</div>
              </div>
            </div>
          </div>

          {/* Hero Dashboard Mockup */}
          <div className="mt-16 relative">
            <div className="relative mx-auto max-w-5xl">
              <div className="rounded-2xl border bg-card p-4 shadow-2xl">
                <div className="rounded-xl bg-gradient-to-br from-muted/30 to-muted/60 aspect-video flex items-center justify-center relative overflow-hidden">
                  {/* Mock Dashboard Interface */}
                  <div className="absolute inset-4 bg-background/90 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
                          <Zap className="size-4 text-background" />
                        </div>
                        <span className="font-semibold text-foreground">InnovateTech Platform</span>
                      </div>
                      <div className="flex gap-2">
                        <div className="size-3 bg-accent rounded-full animate-pulse" />
                        <div className="size-3 bg-primary rounded-full animate-pulse delay-300" />
                        <div className="size-3 bg-secondary rounded-full animate-pulse delay-700" />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                        <TrendingUp className="size-6 text-primary" />
                      </div>
                      <div className="h-16 bg-accent/10 rounded-lg flex items-center justify-center">
                        <Shield className="size-6 text-accent" />
                      </div>
                      <div className="h-16 bg-secondary/10 rounded-lg flex items-center justify-center">
                        <Rocket className="size-6 text-secondary" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-primary/20 rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full w-3/4 animate-pulse" />
                      </div>
                      <div className="h-2 bg-accent/20 rounded-full overflow-hidden">
                        <div className="h-full bg-accent rounded-full w-1/2 animate-pulse delay-500" />
                      </div>
                      <div className="h-2 bg-secondary/20 rounded-full overflow-hidden">
                        <div className="h-full bg-secondary rounded-full w-5/6 animate-pulse delay-1000" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 size-8 bg-primary rounded-full animate-bounce" />
              <div className="absolute -bottom-4 -right-4 size-6 bg-accent rounded-full animate-bounce delay-1000" />
              <div className="absolute top-1/2 -right-8 size-4 bg-secondary rounded-full animate-bounce delay-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Demo Modal Placeholder */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-2xl p-6 max-w-2xl w-full border shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Platform Demo</h3>
              <Button variant="ghost" size="sm" onClick={() => setIsModalOpen(false)}>
                ✕
              </Button>
            </div>
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center">
                <Play className="size-12 text-primary mx-auto mb-2" />
                <p className="text-muted-foreground">Demo video would play here</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
