import { ArrowRight, Heart, DollarSign, Clock, Shield, CheckCircle, MapPin, Activity } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge variant="secondary" className="w-fit" data-testid="badge-ai-powered">
                AI-Powered Healthcare Navigation
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Find Affordable Healthcare,{" "}
                <span className="text-primary">Fast</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Describe your symptoms and get AI-powered recommendations for the right doctor, 
                estimated costs, and nearby care options—eliminating confusion and reducing your healthcare expenses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/analyze">
                  <Button size="lg" className="w-full sm:w-auto" data-testid="button-analyze-symptoms">
                    Analyze Symptoms
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="w-full sm:w-auto" data-testid="button-how-it-works" asChild>
                  <a href="#how-it-works">
                    How It Works
                  </a>
                </Button>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative rounded-2xl overflow-hidden bg-accent/20 p-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-card-border">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Heart className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Symptom Analysis</p>
                      <p className="text-sm text-muted-foreground">AI-powered diagnosis</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-card-border">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <DollarSign className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Cost Transparency</p>
                      <p className="text-sm text-muted-foreground">Know before you go</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-card-border">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">Local Providers</p>
                      <p className="text-sm text-muted-foreground">Find care nearby</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y bg-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="stat-average-savings">
              <div className="text-4xl font-bold text-primary">$200+</div>
              <p className="text-sm text-muted-foreground mt-2">Average Savings per Visit</p>
            </div>
            <div className="text-center" data-testid="stat-response-time">
              <div className="text-4xl font-bold text-primary">&lt;60s</div>
              <p className="text-sm text-muted-foreground mt-2">AI Analysis Response Time</p>
            </div>
            <div className="text-center" data-testid="stat-providers">
              <div className="text-4xl font-bold text-primary">5,000+</div>
              <p className="text-sm text-muted-foreground mt-2">Healthcare Providers</p>
            </div>
            <div className="text-center" data-testid="stat-insurance">
              <div className="text-4xl font-bold text-primary">100%</div>
              <p className="text-sm text-muted-foreground mt-2">Insurance Types Supported</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get personalized healthcare recommendations in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center" data-testid="card-step-1">
              <CardContent className="pt-6">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Describe Symptoms</h3>
                <p className="text-muted-foreground">
                  Tell us what you're experiencing, your location, and insurance type
                </p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="card-step-2">
              <CardContent className="pt-6">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">AI Analysis</h3>
                <p className="text-muted-foreground">
                  Our AI evaluates urgency and recommends the right level of care
                </p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="card-step-3">
              <CardContent className="pt-6">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Get Recommendations</h3>
                <p className="text-muted-foreground">
                  Receive affordable options nearby with estimated costs
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Health Navigator</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Smart healthcare decisions powered by AI
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card data-testid="feature-ai-powered">
              <CardContent className="pt-6">
                <Heart className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">AI-Powered Triage</h3>
                <p className="text-muted-foreground">
                  Advanced AI analyzes your symptoms to determine urgency and recommend appropriate care levels
                </p>
              </CardContent>
            </Card>

            <Card data-testid="feature-cost-transparency">
              <CardContent className="pt-6">
                <DollarSign className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Cost Transparency</h3>
                <p className="text-muted-foreground">
                  See estimated out-of-pocket costs before you visit, helping you avoid surprise medical bills
                </p>
              </CardContent>
            </Card>

            <Card data-testid="feature-insurance-help">
              <CardContent className="pt-6">
                <Shield className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Insurance Guidance</h3>
                <p className="text-muted-foreground">
                  Plain-language explanations of your coverage and tips to maximize your benefits
                </p>
              </CardContent>
            </Card>

            <Card data-testid="feature-local-providers">
              <CardContent className="pt-6">
                <MapPin className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Local Providers</h3>
                <p className="text-muted-foreground">
                  Find the nearest urgent care, telehealth, or specialists accepting your insurance
                </p>
              </CardContent>
            </Card>

            <Card data-testid="feature-fast-results">
              <CardContent className="pt-6">
                <Clock className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Instant Results</h3>
                <p className="text-muted-foreground">
                  Get personalized recommendations in under 60 seconds—no waiting rooms required
                </p>
              </CardContent>
            </Card>

            <Card data-testid="feature-safety-first">
              <CardContent className="pt-6">
                <CheckCircle className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">Safety First</h3>
                <p className="text-muted-foreground">
                  Clear guidance on when to seek emergency care, with built-in safety notices
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <Card className="bg-primary text-primary-foreground border-primary-border">
            <CardContent className="py-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Find Affordable Care?
              </h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Stop delaying care due to confusion and cost. Get personalized healthcare 
                recommendations in seconds.
              </p>
              <Link href="/analyze">
                <Button 
                  size="lg" 
                  variant="secondary"
                  className="text-lg"
                  data-testid="button-cta-analyze"
                >
                  Analyze Your Symptoms Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 bg-accent/5">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Activity className="h-5 w-5 text-primary" />
                <span className="font-bold">Health Navigator</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered healthcare navigation for affordable, accessible care.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Product</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Features</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">How It Works</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Help Center</a></li>
                <li>
                  <Link href="/privacy" data-testid="link-privacy" className="text-muted-foreground hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li><a href="#" className="text-muted-foreground hover:text-foreground">Terms</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Legal</h3>
              <p className="text-xs text-muted-foreground">
                This app is for informational and educational purposes only and does not store or process identifiable health data. It is not a medical service or HIPAA-covered entity.
              </p>
            </div>
          </div>

          <div className="border-t pt-6 text-center text-sm text-muted-foreground">
            <p>© 2025 AI Health Navigator. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
