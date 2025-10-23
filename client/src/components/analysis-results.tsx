import { AlertTriangle, CheckCircle, Info, DollarSign, MapPin, ExternalLink, ArrowLeft, Video, Building2, Stethoscope, Save, Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Alert, AlertDescription } from "./ui/alert";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useState } from "react";
import type { SymptomAnalysisResponse } from "@shared/schema";

interface AnalysisResultsProps {
  result: SymptomAnalysisResponse;
  onStartOver: () => void;
}

export function AnalysisResults({ result, onStartOver }: AnalysisResultsProps) {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [isSaved, setIsSaved] = useState(false);

  const saveMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("/api/analyses/save", "POST", result);
    },
    onSuccess: () => {
      setIsSaved(true);
      toast({
        title: "Analysis Saved",
        description: "You can find this analysis in your history.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Save",
        description: error.message,
        variant: "destructive",
      });
    },
  });
  const urgencyConfig = {
    Emergency: {
      icon: AlertTriangle,
      color: "destructive" as const,
      bgColor: "bg-destructive/10",
      textColor: "text-destructive",
    },
    High: {
      icon: AlertTriangle,
      color: "destructive" as const,
      bgColor: "bg-destructive/10",
      textColor: "text-destructive",
    },
    Moderate: {
      icon: Info,
      color: "default" as const,
      bgColor: "bg-primary/10",
      textColor: "text-primary",
    },
    Low: {
      icon: CheckCircle,
      color: "secondary" as const,
      bgColor: "bg-accent",
      textColor: "text-accent-foreground",
    },
  };

  // Defensive: fallback to Moderate if urgencyLevel is not recognized
  const normalizedUrgencyLevel = (result.urgencyLevel in urgencyConfig) 
    ? result.urgencyLevel 
    : "Moderate";
  
  const config = urgencyConfig[normalizedUrgencyLevel as keyof typeof urgencyConfig];
  const UrgencyIcon = config.icon;

  const providerIcons = {
    "Telehealth": Video,
    "Urgent Care": Building2,
    "Primary Care": Stethoscope,
    "Emergency Room": AlertTriangle,
    "Community Health Center": Building2,
  };

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <Button
            variant="ghost"
            onClick={onStartOver}
            data-testid="button-start-over"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Start New Analysis
          </Button>
          
          {isAuthenticated && (
            <Button
              onClick={() => saveMutation.mutate()}
              disabled={saveMutation.isPending || isSaved}
              data-testid="button-save-analysis"
              variant={isSaved ? "secondary" : "default"}
            >
              {isSaved ? (
                <>
                  <Check className="mr-2 h-4 w-4" />
                  Saved
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  {saveMutation.isPending ? "Saving..." : "Save Analysis"}
                </>
              )}
            </Button>
          )}
        </div>

        {/* Urgency Banner */}
        <Alert variant={config.color} className="mb-8" data-testid="alert-urgency">
          <UrgencyIcon className="h-5 w-5" />
          <AlertDescription className="text-base font-semibold ml-2">
            Urgency Level: {result.urgencyLevel}
          </AlertDescription>
        </Alert>

        {/* Condition Summary */}
        <Card className="mb-8" data-testid="card-condition-summary">
          <CardHeader>
            <CardTitle className="text-2xl">Condition Summary</CardTitle>
            <CardDescription>AI-powered analysis of your symptoms</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-lg leading-relaxed mb-4">{result.conditionSummary}</p>
            <div className="flex items-start gap-2 p-4 rounded-lg bg-accent/50">
              <Info className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                <strong>Recommended Care:</strong> {result.recommendedCareType}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Cost Comparison */}
        {result.estimatedCosts && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Estimated Costs</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {result.estimatedCosts.telehealth && (
                <Card className="hover-elevate" data-testid="card-cost-telehealth">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Video className="h-5 w-5 text-primary" />
                      <span className="font-semibold">Telehealth</span>
                    </div>
                    <div className="text-3xl font-bold text-primary mb-1">
                      {result.estimatedCosts.telehealth}
                    </div>
                    <p className="text-sm text-muted-foreground">Virtual consultation</p>
                  </CardContent>
                </Card>
              )}

              {result.estimatedCosts.urgentCare && (
                <Card className="hover-elevate" data-testid="card-cost-urgent-care">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className="h-5 w-5 text-primary" />
                      <span className="font-semibold">Urgent Care</span>
                    </div>
                    <div className="text-3xl font-bold text-primary mb-1">
                      {result.estimatedCosts.urgentCare}
                    </div>
                    <p className="text-sm text-muted-foreground">In-person visit</p>
                  </CardContent>
                </Card>
              )}

              {result.estimatedCosts.primaryCare && (
                <Card className="hover-elevate" data-testid="card-cost-primary-care">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <Stethoscope className="h-5 w-5 text-primary" />
                      <span className="font-semibold">Primary Care</span>
                    </div>
                    <div className="text-3xl font-bold text-primary mb-1">
                      {result.estimatedCosts.primaryCare}
                    </div>
                    <p className="text-sm text-muted-foreground">Doctor's office</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}

        {/* Insurance Tip */}
        <Alert className="mb-8" data-testid="alert-insurance-tip">
          <DollarSign className="h-4 w-4" />
          <AlertDescription>
            <strong>Insurance Tip:</strong> {result.insuranceTip}
          </AlertDescription>
        </Alert>

        {/* Providers */}
        {result.affordableOptions && result.affordableOptions.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Recommended Providers</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {result.affordableOptions.map((provider) => {
                const ProviderIcon = providerIcons[provider.type] || Building2;
                return (
                  <Card key={provider.id} className="hover-elevate" data-testid={`card-provider-${provider.id}`}>
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start gap-3 flex-1">
                        <div className={`h-12 w-12 rounded-lg ${config.bgColor} flex items-center justify-center flex-shrink-0`}>
                          <ProviderIcon className={`h-6 w-6 ${config.textColor}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-lg mb-1 truncate">{provider.provider}</h3>
                          <Badge variant="secondary" className="mb-2">
                            {provider.type}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                        <span className="font-semibold text-lg">{provider.estimatedCost}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{provider.location}</span>
                      </div>
                      {provider.distance && (
                        <p className="text-sm text-muted-foreground">
                          {provider.distance} away
                        </p>
                      )}
                    </div>

                    {provider.link && (
                      <Button 
                        variant="outline" 
                        className="w-full" 
                        asChild
                        data-testid={`button-provider-link-${provider.id}`}
                      >
                        <a href={provider.link} target="_blank" rel="noopener noreferrer">
                          View Details
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    )}
                  </CardContent>
                </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Safety Notice */}
        <Alert variant="destructive" data-testid="alert-safety-notice">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>Safety Notice:</strong> {result.safetyNotice}
          </AlertDescription>
        </Alert>

        {/* Disclaimer */}
        <Card className="mt-8 bg-muted/50">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">
              <strong>Medical Disclaimer:</strong> This analysis is for informational and navigation purposes only. 
              It does not constitute medical advice, diagnosis, or treatment. Always seek the advice of qualified 
              healthcare providers with any questions you may have regarding a medical condition. In case of 
              emergency, call 911 immediately.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
