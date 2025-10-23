import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Loader2, AlertCircle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { symptomAnalysisRequestSchema, insuranceTypes, type SymptomAnalysisRequest, type SymptomAnalysisResponse, type SavedAnalysis } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { AnalysisResults } from "@/components/analysis-results";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";

export default function Analyze() {
  const [result, setResult] = useState<SymptomAnalysisResponse | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [location] = useLocation();
  const { isAuthenticated } = useAuth();
  
  // Extract ID from query string
  const searchParams = new URLSearchParams(location.split('?')[1] || '');
  const analysisId = searchParams.get('id');
  
  // Load saved analysis if ID is present
  const { data: savedAnalysis, isLoading: loadingAnalysis } = useQuery<SavedAnalysis>({
    queryKey: ["/api/analyses", analysisId],
    enabled: !!analysisId && isAuthenticated,
  });
  
  // Convert saved analysis to result format when loaded
  useEffect(() => {
    if (savedAnalysis) {
      const analysisResult: SymptomAnalysisResponse = {
        id: savedAnalysis.id.toString(),
        symptoms: savedAnalysis.symptoms,
        zipCode: savedAnalysis.zipCode,
        insuranceType: savedAnalysis.insuranceType,
        conditionSummary: savedAnalysis.conditionSummary,
        urgencyLevel: savedAnalysis.urgencyLevel as "Low" | "Moderate" | "High" | "Emergency",
        recommendedCareType: savedAnalysis.recommendedCareType,
        affordableOptions: savedAnalysis.affordableOptions as any,
        insuranceTip: savedAnalysis.insuranceTip,
        safetyNotice: savedAnalysis.safetyNotice,
        estimatedCosts: savedAnalysis.estimatedCosts as any,
        createdAt: savedAnalysis.createdAt,
      };
      setResult(analysisResult);
    }
  }, [savedAnalysis]);

  const form = useForm<SymptomAnalysisRequest>({
    resolver: zodResolver(symptomAnalysisRequestSchema),
    defaultValues: {
      symptoms: "",
      zipCode: "",
      insuranceType: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: SymptomAnalysisRequest) => {
      const response = await apiRequest("POST", "/api/analyze-symptoms", data);
      return await response.json() as SymptomAnalysisResponse;
    },
    onSuccess: (data) => {
      setResult(data);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
  });

  const onSubmit = (data: SymptomAnalysisRequest) => {
    mutation.mutate(data);
  };

  const symptoms = form.watch("symptoms");
  const zipCode = form.watch("zipCode");

  const canProceedToStep2 = symptoms.length >= 10;
  const canProceedToStep3 = canProceedToStep2 && /^\d{5}$/.test(zipCode);

  // Show loading while fetching saved analysis
  if (loadingAnalysis) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    );
  }

  if (result) {
    return <AnalysisResults result={result} onStartOver={() => {
      setResult(null);
      form.reset();
      setCurrentStep(1);
      // Clear the query parameter
      window.history.pushState({}, '', '/analyze');
    }} />;
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                    currentStep >= step
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-border text-muted-foreground"
                  }`}
                  data-testid={`progress-step-${step}`}
                >
                  {currentStep > step ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <span className="font-semibold">{step}</span>
                  )}
                </div>
                {step < 3 && (
                  <div
                    className={`flex-1 h-0.5 mx-2 transition-colors ${
                      currentStep > step ? "bg-primary" : "bg-border"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-muted-foreground mt-2">
            <span>Symptoms</span>
            <span>Location</span>
            <span>Insurance</span>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl md:text-3xl">Analyze Your Symptoms</CardTitle>
            <CardDescription className="text-base">
              Describe what you're experiencing and we'll provide personalized care recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            {mutation.isError && (
              <Alert variant="destructive" className="mb-6" data-testid="alert-error">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Failed to analyze symptoms. Please try again.
                </AlertDescription>
              </Alert>
            )}

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Step 1: Symptoms */}
                <div className={currentStep === 1 ? "block" : "hidden"}>
                  <FormField
                    control={form.control}
                    name="symptoms"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-lg">What symptoms are you experiencing?</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Example: I have a persistent headache and mild fever that started yesterday. I also feel tired and have some body aches."
                            className="min-h-[150px] resize-none text-base"
                            data-testid="input-symptoms"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Please describe your symptoms in detail. Include when they started, severity, and any other relevant information.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex justify-end mt-6">
                    <Button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      disabled={!canProceedToStep2}
                      data-testid="button-next-step-1"
                    >
                      Next: Location
                    </Button>
                  </div>
                </div>

                {/* Step 2: Location */}
                <div className={currentStep === 2 ? "block" : "hidden"}>
                  <FormField
                    control={form.control}
                    name="zipCode"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-lg">What's your ZIP code?</FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            placeholder="12345"
                            maxLength={5}
                            className="text-base"
                            data-testid="input-zip-code"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          We'll use this to find nearby healthcare providers and estimate local costs.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(1)}
                      data-testid="button-back-step-2"
                    >
                      Back
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      disabled={!canProceedToStep3}
                      data-testid="button-next-step-2"
                    >
                      Next: Insurance
                    </Button>
                  </div>
                </div>

                {/* Step 3: Insurance */}
                <div className={currentStep === 3 ? "block" : "hidden"}>
                  <FormField
                    control={form.control}
                    name="insuranceType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-lg">What's your insurance type?</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-insurance-type">
                              <SelectValue placeholder="Select your insurance type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {insuranceTypes.map((type) => (
                              <SelectItem key={type} value={type}>
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          This helps us estimate your out-of-pocket costs and find in-network providers.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Alert className="mt-6" data-testid="alert-disclaimer">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription className="text-sm">
                      <strong>Important:</strong> This app is for informational and educational purposes only and does not store or process identifiable health data. It is not a medical service or HIPAA-covered entity.
                    </AlertDescription>
                  </Alert>

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setCurrentStep(2)}
                      data-testid="button-back-step-3"
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      disabled={mutation.isPending}
                      data-testid="button-submit-analysis"
                      className="min-w-[140px]"
                    >
                      {mutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        "Get Recommendations"
                      )}
                    </Button>
                  </div>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="mt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Need help? Our AI analyzes your symptoms to recommend the right level of care—from telehealth 
            to urgent care—and shows you affordable options nearby.
          </p>
        </div>
      </div>
    </div>
  );
}
