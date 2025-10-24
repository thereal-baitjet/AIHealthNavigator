import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Loader2, AlertCircle, CheckCircle2, Sparkles, Clock, MapPin, Shield } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { symptomAnalysisRequestSchema, insuranceTypes, type SymptomAnalysisRequest, type SymptomAnalysisResponse } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { AnalysisResults } from "@/components/analysis-results";
import { AIAvatar } from "@/components/ai-avatar";

const EXAMPLE_SYMPTOMS = [
  {
    text: "Headache and fever",
    full: "I've had a persistent headache and mild fever (around 100°F) for the past 2 days. I also feel tired and have some body aches."
  },
  {
    text: "Sore throat and cough",
    full: "I have a sore throat that started yesterday, along with a dry cough. No fever, but my throat hurts when I swallow."
  },
  {
    text: "Stomach pain",
    full: "I've been experiencing stomach cramping and nausea since this morning. The pain comes and goes, mostly in my lower abdomen."
  }
];

export default function Analyze() {
  const [result, setResult] = useState<SymptomAnalysisResponse | null>(null);
  const [currentStep, setCurrentStep] = useState(1);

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

  const handleExampleClick = (example: string) => {
    form.setValue("symptoms", example);
  };

  const symptoms = form.watch("symptoms");
  const zipCode = form.watch("zipCode");

  const canProceedToStep2 = symptoms.length >= 10;
  const canProceedToStep3 = canProceedToStep2 && /^\d{5}$/.test(zipCode);

  if (result) {
    return <AnalysisResults result={result} onStartOver={() => {
      setResult(null);
      form.reset();
      setCurrentStep(1);
    }} />;
  }

  return (
    <div className="min-h-screen py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        {/* AI Greeting */}
        <div className="mb-8">
          <div className="flex items-start gap-4">
            <AIAvatar size="lg" showSparkle />
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                Hi! I'm your AI Health Navigator
              </h1>
              <p className="text-base md:text-lg text-muted-foreground">
                Tell me about your symptoms, and I'll help you find the right care at the right price. 
                Let's get started!
              </p>
            </div>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8" role="progressbar" aria-label="Symptom analysis progress" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={3}>
          <div className="flex items-center justify-between mb-2">
            {[1, 2, 3].map((step) => (
              <div key={step} className="flex items-center flex-1">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                    currentStep >= step
                      ? "bg-primary border-primary text-primary-foreground scale-110"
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
                    className={`flex-1 h-0.5 mx-2 transition-all duration-300 ${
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

        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              {currentStep === 1 && <Sparkles className="h-5 w-5 text-primary" />}
              {currentStep === 2 && <MapPin className="h-5 w-5 text-primary" />}
              {currentStep === 3 && <Shield className="h-5 w-5 text-primary" />}
              <CardTitle className="text-xl md:text-2xl">
                {currentStep === 1 && "What's bothering you?"}
                {currentStep === 2 && "Where are you located?"}
                {currentStep === 3 && "What's your insurance?"}
              </CardTitle>
            </div>
            <CardDescription className="text-sm md:text-base">
              {currentStep === 1 && "Describe your symptoms in your own words—like you're talking to a friend"}
              {currentStep === 2 && "Help me find nearby care options that work for you"}
              {currentStep === 3 && "So I can estimate your costs and find in-network providers"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {mutation.isError && (
              <Alert variant="destructive" className="mb-6" data-testid="alert-error">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  Oops! Something went wrong. Please try again in a moment.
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
                        <FormLabel className="text-base font-semibold">
                          Tell me what you're experiencing
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Example: I've had a headache for 2 days with a mild fever. I feel tired and my body aches..."
                            className="min-h-[140px] resize-none text-base"
                            data-testid="input-symptoms"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          Include when symptoms started, how severe they are, and anything else that seems important
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Quick Example Buttons */}
                  {!symptoms && (
                    <div className="mt-4">
                      <p className="text-sm text-muted-foreground mb-3">
                        Not sure what to write? Try one of these examples:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {EXAMPLE_SYMPTOMS.map((example, idx) => (
                          <Button
                            key={idx}
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => handleExampleClick(example.full)}
                            className="text-xs"
                            data-testid={`button-example-${idx}`}
                          >
                            <Sparkles className="h-3 w-3 mr-1" />
                            {example.text}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end mt-6">
                    <Button
                      type="button"
                      onClick={() => setCurrentStep(2)}
                      disabled={!canProceedToStep2}
                      size="lg"
                      data-testid="button-next-step-1"
                    >
                      Continue
                      <CheckCircle2 className="ml-2 h-4 w-4" />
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
                        <FormLabel className="text-base font-semibold">
                          What's your ZIP code?
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="text"
                            placeholder="12345"
                            maxLength={5}
                            className="text-lg font-mono text-center"
                            data-testid="input-zipcode"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription>
                          I'll use this to find doctors, urgent care, and other providers near you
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
                      size="lg"
                      data-testid="button-next-step-2"
                    >
                      Continue
                      <CheckCircle2 className="ml-2 h-4 w-4" />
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
                        <FormLabel className="text-base font-semibold">
                          Select your insurance type
                        </FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="text-base" data-testid="select-insurance">
                              <SelectValue placeholder="Choose your insurance..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {insuranceTypes.map((type) => (
                              <SelectItem key={type} value={type} className="text-base">
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          This helps me show you accurate costs and find providers that accept your plan
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Alert className="mt-6" data-testid="alert-disclaimer">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription className="text-sm">
                      <strong>Quick reminder:</strong> I'm here to guide you, not diagnose. This is for educational purposes and doesn't store your personal health information.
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
                      size="lg"
                      data-testid="button-submit"
                      className="min-w-[180px]"
                    >
                      {mutation.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          Get My Results
                          <Sparkles className="ml-2 h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>

        {/* Loading State Overlay */}
        {mutation.isPending && (
          <div 
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 flex items-center justify-center"
            role="status"
            aria-live="polite"
            aria-label="Analyzing your symptoms"
          >
            <Card className="w-full max-w-md mx-4">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="relative">
                    <AIAvatar size="lg" />
                    <div className="absolute inset-0 animate-ping">
                      <AIAvatar size="lg" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Analyzing your symptoms...</h3>
                    <p className="text-sm text-muted-foreground">
                      I'm reviewing your information and searching for the best care options nearby
                    </p>
                  </div>
                  <div className="w-full space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-primary animate-pulse" />
                      <span>Assessing urgency level</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-primary animate-pulse" />
                      <span>Finding nearby providers</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Shield className="h-4 w-4 text-primary animate-pulse" />
                      <span>Calculating costs</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Help Section */}
        <div className="mt-8">
          <Card className="bg-accent/50 border-accent">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">This only takes a minute</h3>
                  <p className="text-sm text-muted-foreground">
                    Answer a few quick questions and I'll match you with affordable care options—from telehealth to urgent care—based on your symptoms and location.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
