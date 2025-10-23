import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { AlertTriangle, CheckCircle, Info, Calendar, MapPin, DollarSign } from "lucide-react";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import type { SavedAnalysis } from "@shared/schema";

export default function History() {
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const { toast } = useToast();

  const { data: analyses, isLoading } = useQuery<SavedAnalysis[]>({
    queryKey: ["/api/analyses"],
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      toast({
        title: "Authentication Required",
        description: "Please log in to view your history",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [isAuthenticated, authLoading, toast]);

  if (authLoading || isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-muted rounded w-1/3"></div>
          <div className="h-64 bg-muted rounded"></div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const urgencyConfig = {
    Emergency: { icon: AlertTriangle, color: "destructive" as const },
    High: { icon: AlertTriangle, color: "destructive" as const },
    Moderate: { icon: Info, color: "default" as const },
    Low: { icon: CheckCircle, color: "secondary" as const },
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Health Analyses</h1>
          <p className="text-muted-foreground">
            Review your past symptom analyses and care recommendations
          </p>
        </div>

        {!analyses || analyses.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground mb-4">
                You haven't saved any analyses yet.
              </p>
              <Link href="/analyze">
                <Button data-testid="button-analyze-first">
                  Analyze Symptoms
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {analyses.map((analysis) => {
              const config = urgencyConfig[analysis.urgencyLevel as keyof typeof urgencyConfig] || urgencyConfig.Moderate;
              const UrgencyIcon = config.icon;
              const date = new Date(analysis.createdAt);

              return (
                <Card key={analysis.id} className="hover-elevate" data-testid={`card-analysis-${analysis.id}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-xl mb-2">
                          {analysis.conditionSummary.substring(0, 100)}
                          {analysis.conditionSummary.length > 100 ? "..." : ""}
                        </CardTitle>
                        <CardDescription className="flex flex-wrap items-center gap-3">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {date.toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {analysis.zipCode}
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3" />
                            {analysis.insuranceType}
                          </span>
                        </CardDescription>
                      </div>
                      <Badge variant={config.color} className="flex items-center gap-1 flex-shrink-0">
                        <UrgencyIcon className="h-3 w-3" />
                        {analysis.urgencyLevel}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-3">
                      <p className="text-sm text-muted-foreground mb-1">Symptoms:</p>
                      <p className="text-sm">
                        {analysis.symptoms.substring(0, 150)}
                        {analysis.symptoms.length > 150 ? "..." : ""}
                      </p>
                    </div>
                    <div className="mb-3">
                      <p className="text-sm text-muted-foreground mb-1">Recommended Care:</p>
                      <p className="text-sm font-medium">{analysis.recommendedCareType}</p>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/analyze?id=${analysis.id}`}>
                        <Button variant="outline" size="sm" data-testid={`button-view-${analysis.id}`}>
                          View Details
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
