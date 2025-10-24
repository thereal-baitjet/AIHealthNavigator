import { AlertTriangle, CheckCircle, Info, DollarSign, MapPin, ExternalLink, ArrowLeft, Video, Building2, Stethoscope, Clock, BookOpen, GraduationCap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Alert, AlertDescription } from "./ui/alert";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { AIAvatar } from "./ai-avatar";
import type { SymptomAnalysisResponse } from "@shared/schema";

interface AnalysisResultsProps {
  result: SymptomAnalysisResponse;
  onStartOver: () => void;
}

export function AnalysisResults({ result, onStartOver }: AnalysisResultsProps) {
  const urgencyConfig = {
    Emergency: {
      icon: AlertTriangle,
      color: "destructive" as const,
      bgColor: "bg-destructive/10",
      textColor: "text-destructive",
      message: "Seek immediate medical attention",
    },
    High: {
      icon: AlertTriangle,
      color: "destructive" as const,
      bgColor: "bg-destructive/10",
      textColor: "text-destructive",
      message: "You should get care today",
    },
    Moderate: {
      icon: Info,
      color: "default" as const,
      bgColor: "bg-primary/10",
      textColor: "text-primary",
      message: "You can schedule care soon",
    },
    Low: {
      icon: CheckCircle,
      color: "default" as const,
      bgColor: "bg-accent",
      textColor: "text-accent-foreground",
      message: "This can likely wait a bit",
    },
  };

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
    <div className="min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        {/* AI Response Header */}
        <div className="mb-8">
          <div className="flex items-start gap-4 mb-6">
            <AIAvatar size="lg" showSparkle />
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                Here's what I found for you
              </h1>
              <p className="text-base md:text-lg text-muted-foreground">
                I've analyzed your symptoms and found some care options that should work well for you. Let me walk you through them.
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            onClick={onStartOver}
            data-testid="button-start-over"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Start New Analysis
          </Button>
        </div>

        {/* Urgency Alert */}
        <Alert variant={config.color} className="mb-8" data-testid="alert-urgency">
          <UrgencyIcon className="h-5 w-5" />
          <AlertDescription className="text-base font-semibold ml-2">
            <span className="block md:inline">Urgency: {result.urgencyLevel}</span>
            <span className="text-sm font-normal block md:inline md:ml-2">— {config.message}</span>
          </AlertDescription>
        </Alert>

        {/* What's Going On */}
        <Card className="mb-8" data-testid="card-condition-summary">
          <CardHeader>
            <CardTitle className="text-xl md:text-2xl">What's likely going on</CardTitle>
            <CardDescription>Based on your symptoms</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-base md:text-lg leading-relaxed mb-4">{result.conditionSummary}</p>
            <div className="flex items-start gap-3 p-4 rounded-lg bg-accent/50">
              <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-semibold mb-1">My recommendation</p>
                <p className="text-sm text-muted-foreground">
                  {result.recommendedCareType}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Cost Comparison */}
        {result.estimatedCosts && (
          <div className="mb-8">
            <div className="mb-4">
              <h2 className="text-xl md:text-2xl font-bold mb-2">What it might cost you</h2>
              <p className="text-sm md:text-base text-muted-foreground">
                Here are estimated out-of-pocket costs with your {result.insuranceType}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {result.estimatedCosts.telehealth && (
                <Card className="hover-elevate" data-testid="card-cost-telehealth">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Video className="h-5 w-5 text-primary" />
                      <span className="font-semibold">Telehealth</span>
                      <Badge variant="secondary" className="ml-auto text-xs">
                        Most affordable
                      </Badge>
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">
                      {result.estimatedCosts.telehealth}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">Video or phone consultation</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>Usually available same-day</span>
                    </div>
                  </CardContent>
                </Card>
              )}

              {result.estimatedCosts.urgentCare && (
                <Card className="hover-elevate" data-testid="card-cost-urgent-care">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Building2 className="h-5 w-5 text-primary" />
                      <span className="font-semibold">Urgent Care</span>
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">
                      {result.estimatedCosts.urgentCare}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">Walk-in clinic visit</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>No appointment needed</span>
                    </div>
                  </CardContent>
                </Card>
              )}

              {result.estimatedCosts.primaryCare && (
                <Card className="hover-elevate" data-testid="card-cost-primary-care">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Stethoscope className="h-5 w-5 text-primary" />
                      <span className="font-semibold">Primary Care</span>
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">
                      {result.estimatedCosts.primaryCare}
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">Doctor's office appointment</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>May need to schedule ahead</span>
                    </div>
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
            <strong>Cost-saving tip:</strong> {result.insuranceTip}
          </AlertDescription>
        </Alert>

        {/* Providers */}
        {result.affordableOptions && result.affordableOptions.length > 0 && (
          <div className="mb-8">
            <div className="mb-4">
              <h2 className="text-xl md:text-2xl font-bold mb-2">Where you can get care</h2>
              <p className="text-sm md:text-base text-muted-foreground">
                I found {result.affordableOptions.length} provider{result.affordableOptions.length !== 1 ? 's' : ''} near you that match your needs
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {result.affordableOptions.map((provider) => {
                const ProviderIcon = providerIcons[provider.type] || Building2;
                return (
                  <Card key={provider.id} className="hover-elevate" data-testid={`card-provider-${provider.id}`}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-3 mb-4">
                        <div className={`h-12 w-12 rounded-lg ${config.bgColor} flex items-center justify-center flex-shrink-0`}>
                          <ProviderIcon className={`h-6 w-6 ${config.textColor}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-semibold text-base md:text-lg mb-1">{provider.provider}</h3>
                          <Badge variant="secondary" className="mb-2">
                            {provider.type}
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-3 mb-4">
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-primary flex-shrink-0" />
                          <span className="font-semibold text-lg">{provider.estimatedCost}</span>
                          <span className="text-xs text-muted-foreground">est. cost</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <MapPin className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <span className="text-sm">{provider.location}</span>
                            {provider.distance && (
                              <p className="text-xs text-muted-foreground">
                                {provider.distance} away
                              </p>
                            )}
                          </div>
                        </div>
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

        {/* Educational Resources */}
        {result.educationalResources && result.educationalResources.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-bold">Learn more about your symptoms</h2>
                <p className="text-sm md:text-base text-muted-foreground">
                  I found some helpful articles from trusted medical sources
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {result.educationalResources.map((resource) => (
                <Card key={resource.id} className="hover-elevate" data-testid={`card-resource-${resource.id}`}>
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-3 mb-3">
                      <BookOpen className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-base mb-1">{resource.title}</h3>
                        <Badge variant="secondary" className="mb-2 text-xs">
                          {resource.source}
                        </Badge>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      {resource.description}
                    </p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full" 
                      asChild
                      data-testid={`button-resource-link-${resource.id}`}
                    >
                      <a href={resource.url} target="_blank" rel="noopener noreferrer">
                        Read Article
                        <ExternalLink className="ml-2 h-3 w-3" />
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <Alert className="mt-4">
              <Info className="h-4 w-4" />
              <AlertDescription>
                These articles are from reputable medical organizations and can help you better understand your symptoms. However, they don't replace professional medical advice.
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Safety Notice */}
        <Alert variant="destructive" className="mb-8" data-testid="alert-safety-notice">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>Important safety information:</strong> {result.safetyNotice}
          </AlertDescription>
        </Alert>

        {/* Medical Disclaimer */}
        <Card className="bg-muted/50">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground">
              <strong>Remember:</strong> I'm here to guide you, not replace your doctor. This analysis is for informational purposes only and doesn't constitute medical advice or diagnosis. For medical emergencies, call 911 immediately. For all health concerns, please consult with qualified healthcare professionals.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
