import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Database, Share2, Trash2, Clock, Lock } from "lucide-react";

export default function Privacy() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-lg text-muted-foreground">
            Last Updated: October 24, 2025
          </p>
        </div>

        {/* Overview */}
        <Card className="mb-6" data-testid="card-privacy-overview">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <CardTitle>Our Privacy Commitment</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-base leading-relaxed">
              AI Health Navigator operates as a <strong>completely stateless and anonymous</strong> service. 
              We do not require user accounts, we do not store your symptom information, and we do not 
              track your identity. This privacy policy explains exactly what data we collect, how we use it, 
              and your rights.
            </p>
            <p className="text-base leading-relaxed font-semibold text-destructive">
              Important: This application is for educational and testing purposes only. We are NOT HIPAA 
              compliant and do NOT operate as a covered healthcare entity.
            </p>
          </CardContent>
        </Card>

        {/* What Data We Collect */}
        <Card className="mb-6" data-testid="card-data-collection">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="h-6 w-6 text-primary" />
              <CardTitle>What Data We Collect</CardTitle>
            </div>
            <CardDescription>Information you provide during symptom analysis</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Temporary Session Data (In-Memory Only):</h3>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li><strong>Symptom Description:</strong> The text you enter describing your health symptoms</li>
                <li><strong>ZIP Code:</strong> Your 5-digit postal code for finding nearby healthcare providers</li>
                <li><strong>Insurance Type:</strong> Your insurance carrier or self-pay status for cost estimation</li>
              </ul>
            </div>
            
            <div className="p-4 rounded-lg bg-accent/50 border border-border">
              <p className="text-sm">
                <strong>Key Point:</strong> This data is processed <strong>in-memory only</strong> during your 
                active session and is <strong>permanently deleted</strong> when you close the page or start a 
                new analysis. We maintain zero database records of your symptoms or personal information.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Technical Data:</h3>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li><strong>Browser Information:</strong> Basic device and browser type for compatibility</li>
                <li><strong>IP Address:</strong> Automatically logged by our hosting provider (Replit) for security</li>
                <li><strong>Session Analytics:</strong> Anonymous usage statistics (page views, clicks) without personal identifiers</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2">What We DO NOT Collect:</h3>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>Your name, email address, phone number, or any personal identifiers</li>
                <li>Account credentials (we have no user accounts)</li>
                <li>Payment information (our service is free)</li>
                <li>Persistent cookies beyond session management</li>
                <li>Location data beyond the ZIP code you explicitly provide</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* How We Use Data */}
        <Card className="mb-6" data-testid="card-data-use">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Clock className="h-6 w-6 text-primary" />
              <CardTitle>How We Use Your Data</CardTitle>
            </div>
            <CardDescription>Purpose and processing of collected information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Primary Purpose:</h3>
              <p className="mb-2">We use your symptom data solely to:</p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li><strong>Generate AI Analysis:</strong> Your symptoms are sent to OpenAI's GPT-5 model to assess urgency level and recommend appropriate care types</li>
                <li><strong>Find Local Providers:</strong> Your ZIP code is sent to Google Places API to identify nearby healthcare facilities</li>
                <li><strong>Estimate Costs:</strong> Your insurance type is used to calculate approximate out-of-pocket costs for different care options</li>
                <li><strong>Display Results:</strong> We present the analysis, providers, and cost estimates to you in a single session</li>
              </ul>
            </div>

            <div className="p-4 rounded-lg bg-accent/50 border border-border">
              <p className="text-sm">
                <strong>Data Lifecycle:</strong> Your data exists only during the active request/response cycle 
                (typically 3-10 seconds). Once results are displayed, the original data is discarded from our 
                servers. Starting a new analysis creates an entirely new session with no connection to previous ones.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">We DO NOT Use Your Data For:</h3>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>Marketing, advertising, or promotional purposes</li>
                <li>Training AI models (OpenAI may use API data per their policy, see below)</li>
                <li>Selling or renting to third parties</li>
                <li>Creating user profiles or tracking behavior across sessions</li>
                <li>Medical diagnosis or treatment (this is an informational tool only)</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Data Sharing */}
        <Card className="mb-6" data-testid="card-data-sharing">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Share2 className="h-6 w-6 text-primary" />
              <CardTitle>Who We Share Data With</CardTitle>
            </div>
            <CardDescription>Third-party services that process your information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Required Service Providers:</h3>
              
              <div className="space-y-4 mt-4">
                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold">OpenAI (GPT-5 API)</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    <strong>What We Share:</strong> Symptom descriptions only (no ZIP code, no insurance type)
                  </p>
                  <p className="text-sm text-muted-foreground mb-2">
                    <strong>Purpose:</strong> AI-powered symptom analysis and care recommendations
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <strong>Their Policy:</strong> OpenAI may retain API requests for up to 30 days for abuse monitoring, 
                    but does not use API data to train models. See{" "}
                    <a 
                      href="https://openai.com/policies/privacy-policy" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      OpenAI Privacy Policy
                    </a>
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold">Google Places API</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    <strong>What We Share:</strong> ZIP code only (converted to geographic coordinates)
                  </p>
                  <p className="text-sm text-muted-foreground mb-2">
                    <strong>Purpose:</strong> Finding nearby healthcare providers, hospitals, and urgent care facilities
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <strong>Their Policy:</strong> Google processes location data per their API terms. See{" "}
                    <a 
                      href="https://policies.google.com/privacy" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      Google Privacy Policy
                    </a>
                  </p>
                </div>

                <div className="border-l-4 border-primary pl-4">
                  <h4 className="font-semibold">Replit (Hosting Provider)</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    <strong>What They Collect:</strong> Server logs including IP addresses, timestamps, and HTTP requests
                  </p>
                  <p className="text-sm text-muted-foreground mb-2">
                    <strong>Purpose:</strong> Infrastructure hosting, security, and performance monitoring
                  </p>
                  <p className="text-sm text-muted-foreground">
                    <strong>Their Policy:</strong> See{" "}
                    <a 
                      href="https://replit.com/site/privacy" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      Replit Privacy Policy
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
              <p className="text-sm">
                <strong>Important:</strong> We do NOT share your data with insurance companies, healthcare 
                providers, employers, marketing firms, data brokers, or any other third parties beyond the 
                services listed above.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Legal Disclosure:</h3>
              <p className="text-sm text-muted-foreground">
                We may disclose information if required by law, court order, or government regulation, or to 
                protect our legal rights, prevent fraud, or ensure user safety. However, given our stateless 
                architecture, we typically have no stored data to disclose.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Data Retention */}
        <Card className="mb-6" data-testid="card-data-retention">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Trash2 className="h-6 w-6 text-primary" />
              <CardTitle>Data Retention & Deletion</CardTitle>
            </div>
            <CardDescription>How long we keep your information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Automatic Deletion:</h3>
              <p className="mb-2">Your symptom analysis data is automatically deleted:</p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li><strong>Immediately</strong> after displaying your results (in-memory processing only)</li>
                <li><strong>When you click "Start New Analysis"</strong> - creates a fresh session</li>
                <li><strong>When you close the browser tab</strong> - no session data persists</li>
                <li><strong>When your browser session expires</strong> - typically after inactivity</li>
              </ul>
            </div>

            <div className="p-4 rounded-lg bg-accent/50 border border-border">
              <p className="text-sm">
                <strong>Zero Retention Policy:</strong> We operate with zero database storage for symptom analyses. 
                There are no saved analyses, no user accounts, and no historical records. Each session is completely 
                independent and anonymous.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Third-Party Retention:</h3>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li><strong>OpenAI:</strong> May retain API logs for up to 30 days for abuse monitoring</li>
                <li><strong>Google:</strong> May retain API usage data per their standard policies</li>
                <li><strong>Replit:</strong> Server logs may be retained for security purposes per their policy</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* User Rights */}
        <Card className="mb-6" data-testid="card-user-rights">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lock className="h-6 w-6 text-primary" />
              <CardTitle>Your Rights & Consent</CardTitle>
            </div>
            <CardDescription>How to control your information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Consent:</h3>
              <p className="text-sm text-muted-foreground mb-2">
                By using AI Health Navigator, you consent to the collection and processing of your symptom 
                information as described in this privacy policy. Your use of the service constitutes acceptance 
                of these terms.
              </p>
              <p className="text-sm text-muted-foreground">
                <strong>Voluntary Use:</strong> Providing symptom information is entirely voluntary. You may 
                stop using the service at any time without consequence.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">How to Revoke Consent:</h3>
              <p className="text-sm text-muted-foreground mb-2">
                Given our stateless, anonymous architecture, revoking consent is simple:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li><strong>Immediate:</strong> Simply close the browser tab or click "Start New Analysis"</li>
                <li><strong>Complete:</strong> Do not use the service again if you wish to permanently revoke consent</li>
                <li><strong>Effective:</strong> Since we store no data, there is nothing to delete or remove from our systems</li>
              </ul>
            </div>

            <div className="p-4 rounded-lg bg-accent/50 border border-border">
              <p className="text-sm">
                <strong>No Account Deletion Needed:</strong> Unlike services with user accounts, you don't need 
                to request account deletion or data erasure. We have no accounts and no stored data associated 
                with you.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Your Privacy Rights:</h3>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li><strong>Right to Know:</strong> This policy explains exactly what we collect and how we use it</li>
                <li><strong>Right to Access:</strong> You can view all data you provide before submitting</li>
                <li><strong>Right to Delete:</strong> Automatic - data deleted immediately after each session</li>
                <li><strong>Right to Opt-Out:</strong> Stop using the service at any time</li>
                <li><strong>Right to Not Be Tracked:</strong> We do not create user profiles or track across sessions</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-2">Contact for Privacy Concerns:</h3>
              <p className="text-sm text-muted-foreground">
                For questions about this privacy policy or your data rights, you may contact the application 
                administrator. However, please note that due to our anonymous architecture, we cannot retrieve, 
                modify, or delete specific user data as we do not store it.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="mb-6" data-testid="card-security">
          <CardHeader>
            <CardTitle>Data Security</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-base leading-relaxed">
              We implement industry-standard security measures:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2">
              <li><strong>HTTPS Encryption:</strong> All data transmitted between your browser and our servers is encrypted</li>
              <li><strong>API Security:</strong> Secure connections to OpenAI and Google APIs with authentication</li>
              <li><strong>No Storage:</strong> The best security is not storing data - we keep zero persistent records</li>
              <li><strong>No Authentication:</strong> No passwords to leak, no accounts to compromise</li>
            </ul>
            <p className="text-sm text-muted-foreground mt-4">
              <strong>However:</strong> No system is 100% secure. By using this service, you acknowledge that 
              internet-based data transmission carries inherent risks.
            </p>
          </CardContent>
        </Card>

        {/* HIPAA Notice */}
        <Card className="mb-6 border-destructive" data-testid="card-hipaa-notice">
          <CardHeader>
            <CardTitle className="text-destructive">HIPAA Compliance Notice</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-base leading-relaxed font-semibold">
              AI Health Navigator is NOT HIPAA compliant and does NOT operate as a covered healthcare entity.
            </p>
            <ul className="list-disc list-inside space-y-2 ml-2 text-sm">
              <li>We do not provide medical services, diagnosis, or treatment</li>
              <li>We are not a healthcare provider, health plan, or healthcare clearinghouse</li>
              <li>Information you provide is NOT protected under HIPAA regulations</li>
              <li>Do not enter identifiable health information if you require HIPAA protection</li>
              <li>This is an educational and informational tool only</li>
            </ul>
            <p className="text-sm text-muted-foreground mt-4">
              <strong>Warning:</strong> While we do not intentionally create Protected Health Information (PHI) 
              by avoiding user accounts and data storage, you should still avoid entering highly sensitive or 
              identifiable health details if you have privacy concerns.
            </p>
          </CardContent>
        </Card>

        {/* Children's Privacy */}
        <Card className="mb-6" data-testid="card-children-privacy">
          <CardHeader>
            <CardTitle>Children's Privacy</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-base leading-relaxed">
              AI Health Navigator is not intended for use by children under 13 years of age. We do not 
              knowingly collect information from children. If you are under 13, please do not use this service.
            </p>
          </CardContent>
        </Card>

        {/* Changes to Policy */}
        <Card className="mb-6" data-testid="card-policy-changes">
          <CardHeader>
            <CardTitle>Changes to This Privacy Policy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-base leading-relaxed">
              We may update this privacy policy from time to time. Changes will be posted on this page with 
              an updated "Last Updated" date. Continued use of the service after changes constitutes acceptance 
              of the updated policy.
            </p>
            <p className="text-sm text-muted-foreground">
              <strong>Material Changes:</strong> For significant changes affecting data collection or use, we 
              will display a prominent notice on the application homepage.
            </p>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-8 p-6 rounded-lg bg-muted/50 border border-border">
          <p className="text-sm text-muted-foreground">
            <strong>Summary:</strong> AI Health Navigator is a free, anonymous, stateless symptom navigation tool. 
            We collect minimal data (symptoms, ZIP, insurance) to provide AI-powered recommendations, share it only 
            with necessary service providers (OpenAI, Google Places), and automatically delete it after each session. 
            You can revoke consent simply by closing the page. We are not HIPAA compliant and this is for educational 
            purposes only.
          </p>
        </div>
      </div>
    </div>
  );
}
