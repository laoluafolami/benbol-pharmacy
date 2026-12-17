import { Shield, Lock, Eye, Database, UserCheck, FileText } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';

export default function PrivacyPolicyPage() {
  return (
    <div className="pb-4">
      <PageIntro
        compact
        eyebrow="Your Privacy Matters"
        title="Privacy Policy"
        description="How we protect and handle your personal information"
      />

      {/* Content */}
      <div className="wrap py-12 sm:py-16">
        <Reveal className="mx-auto max-w-3xl">
          {/* Last Updated */}
          <div className="mb-8 rounded-2xl border border-line bg-paper-2/50 p-4">
            <p className="text-sm text-ink-soft">
              <strong>Last Updated:</strong> December 19, 2024
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <Shield className="w-8 h-8 text-pine dark:text-citrus" />
              <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Introduction</h2>
            </div>
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-ink-soft leading-relaxed">
                Benbol Pharmacy ("we," "our," or "us") is committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or interact with us in any way.
              </p>
              <p className="text-ink-soft leading-relaxed mt-4">
                By using our services, you agree to the collection and use of information in accordance with this policy. If you do not agree with our policies and practices, please do not use our services.
              </p>
            </div>
          </section>

          {/* Information We Collect */}
          <section className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <Database className="w-8 h-8 text-pine dark:text-citrus" />
              <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Information We Collect</h2>
            </div>
            
            <div className="space-y-6">
              <div className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="mb-3 text-lg font-semibold text-ink">Personal Information</h3>
                <p className="text-ink-soft mb-3">We may collect the following personal information:</p>
                <ul className="list-disc list-inside space-y-2 text-ink-soft">
                  <li>Name and contact information (email, phone number, address)</li>
                  <li>Date of birth and age</li>
                  <li>Medical and prescription information</li>
                  <li>Insurance information</li>
                  <li>Payment and billing information</li>
                  <li>Account credentials (username and password)</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="mb-3 text-lg font-semibold text-ink">Health Information</h3>
                <p className="text-ink-soft mb-3">As a pharmacy, we collect health-related information including:</p>
                <ul className="list-disc list-inside space-y-2 text-ink-soft">
                  <li>Prescription details and medication history</li>
                  <li>Allergies and medical conditions</li>
                  <li>Healthcare provider information</li>
                  <li>Consultation notes and health assessments</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="mb-3 text-lg font-semibold text-ink">Automatically Collected Information</h3>
                <p className="text-ink-soft mb-3">When you visit our website, we automatically collect:</p>
                <ul className="list-disc list-inside space-y-2 text-ink-soft">
                  <li>IP address and browser type</li>
                  <li>Device information and operating system</li>
                  <li>Pages visited and time spent on our site</li>
                  <li>Referring website addresses</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="mb-3 text-lg font-semibold text-ink">Google Analytics</h3>
                <p className="text-ink-soft mb-3">We use Google Analytics to understand how visitors use our website. Google Analytics collects:</p>
                <ul className="list-disc list-inside space-y-2 text-ink-soft">
                  <li>Your IP address (anonymized)</li>
                  <li>Geographic location (country, city, region)</li>
                  <li>Device type and browser information</li>
                  <li>Pages visited and time spent on each page</li>
                  <li>Referral sources and user interactions</li>
                  <li>Session duration and bounce rate</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Google Analytics Details */}
          <section className="mb-12">
            <h2 className="mb-4 font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Google Analytics Privacy</h2>
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-ink-soft mb-4">
                <strong>How Google Uses This Data:</strong> Google Analytics uses cookies to track your activity. Google may use this data to provide analytics reports, improve website functionality, detect fraud, and serve personalized advertisements.
              </p>
              <p className="text-ink-soft mb-4">
                <strong>Your Privacy:</strong> Google Analytics data is anonymized and does not identify you personally. However, if you are logged into your Google account while visiting our site, Google may associate your visit with your account.
              </p>
              <p className="text-ink-soft mb-4">
                <strong>Opt-Out Options:</strong> You can opt out of Google Analytics tracking by:
              </p>
              <ul className="list-disc list-inside space-y-2 text-ink-soft mb-4">
                <li>Installing the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-pine dark:text-citrus underline decoration-citrus/60 underline-offset-2 hover:decoration-pine dark:hover:decoration-citrus">Google Analytics Opt-out Browser Add-on</a></li>
                <li>Disabling cookies in your browser settings</li>
                <li>Using private/incognito browsing mode</li>
              </ul>
              <p className="text-ink-soft">
                For more information about Google Analytics and privacy, visit <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-pine dark:text-citrus underline decoration-citrus/60 underline-offset-2 hover:decoration-pine dark:hover:decoration-citrus">Google's Privacy Policy</a>.
              </p>
            </div>
          </section>

          {/* How We Use Your Information */}
          <section className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <UserCheck className="w-8 h-8 text-pine dark:text-citrus" />
              <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">How We Use Your Information</h2>
            </div>
            
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-ink-soft mb-4">We use your information for the following purposes:</p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Pharmaceutical Services:</strong> To fill prescriptions, provide medication counseling, and manage your healthcare needs</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Communication:</strong> To contact you about appointments, prescription refills, and health-related updates</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Payment Processing:</strong> To process transactions and maintain billing records</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Service Improvement:</strong> To enhance our services and customer experience</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Legal Compliance:</strong> To comply with healthcare regulations and legal obligations</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Marketing:</strong> To send newsletters and promotional materials (with your consent)</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Information Sharing */}
          <section className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <Eye className="w-8 h-8 text-pine dark:text-citrus" />
              <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Information Sharing and Disclosure</h2>
            </div>
            
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-ink-soft mb-4">We may share your information with:</p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Healthcare Providers:</strong> Your doctors and healthcare professionals for coordinated care</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Insurance Companies:</strong> For claims processing and verification</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Service Providers:</strong> Third-party vendors who assist in our operations (payment processors, IT services)</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Legal Authorities:</strong> When required by law or to protect rights and safety</span>
                </li>
              </ul>
              <p className="text-ink-soft mt-4 font-semibold">
                We do not sell your personal information to third parties.
              </p>
            </div>
          </section>

          {/* Data Security */}
          <section className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <Lock className="w-8 h-8 text-pine dark:text-citrus" />
              <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Data Security</h2>
            </div>
            
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-ink-soft mb-4">
                We implement appropriate technical and organizational security measures to protect your personal information, including:
              </p>
              <ul className="list-disc list-inside space-y-2 text-ink-soft">
                <li>Encryption of sensitive data in transit and at rest</li>
                <li>Secure servers and databases with access controls</li>
                <li>Regular security audits and updates</li>
                <li>Employee training on data protection</li>
                <li>Compliance with healthcare data protection standards</li>
              </ul>
              <p className="text-ink-soft mt-4">
                However, no method of transmission over the internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.
              </p>
            </div>
          </section>

          {/* Your Rights */}
          <section className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <FileText className="w-8 h-8 text-pine dark:text-citrus" />
              <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Your Rights</h2>
            </div>
            
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-ink-soft mb-4">You have the right to:</p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">✓</span>
                  <span className="text-ink-soft">Access your personal information</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">✓</span>
                  <span className="text-ink-soft">Request correction of inaccurate information</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">✓</span>
                  <span className="text-ink-soft">Request deletion of your information (subject to legal requirements)</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">✓</span>
                  <span className="text-ink-soft">Opt-out of marketing communications</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">✓</span>
                  <span className="text-ink-soft">Request a copy of your data</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">✓</span>
                  <span className="text-ink-soft">Withdraw consent for data processing</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Data Retention */}
          <section className="mb-12">
            <h2 className="mb-4 font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Data Retention</h2>
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-ink-soft">
                We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements. Healthcare records are retained in accordance with Nigerian healthcare regulations and professional standards.
              </p>
            </div>
          </section>

          {/* Children's Privacy */}
          <section className="mb-12">
            <h2 className="mb-4 font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Children's Privacy</h2>
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-ink-soft">
                Our services are not directed to children under 18. We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
              </p>
            </div>
          </section>

          {/* Changes to Policy */}
          <section className="mb-12">
            <h2 className="mb-4 font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Changes to This Policy</h2>
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-ink-soft">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date. You are advised to review this policy periodically for any changes.
              </p>
            </div>
          </section>

          {/* Contact Information */}
          <section className="mb-12">
            <h2 className="mb-4 font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Contact Us</h2>
            <div className="rounded-2xl border border-citrus/50 bg-citrus/10 p-6">
              <p className="text-ink-soft mb-4">
                If you have questions about this Privacy Policy or wish to exercise your rights, please contact us:
              </p>
              <div className="space-y-2 text-ink-soft">
                <p><strong>Benbol Pharmacy</strong></p>
                <p>Vickie's Plaza, Lekki-Epe Expressway</p>
                <p>Sun View 2nd gate Bus stop</p>
                <p>Opposite Peace Garden & Crown Estates</p>
                <p>Sangotedo, Lagos, Nigeria</p>
                <p className="mt-4"><strong>Email:</strong> benbolglobal@gmail.com</p>
                <p><strong>Phone:</strong> 09167858034</p>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
