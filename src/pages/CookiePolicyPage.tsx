import { Cookie, Settings, BarChart, Shield, Eye, CheckCircle } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';

export default function CookiePolicyPage() {
  return (
    <div className="pb-4">
      <PageIntro
        compact
        eyebrow="Transparency First"
        title="Cookie Policy"
        description="Understanding how we use cookies and tracking technologies"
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
              <Cookie className="w-8 h-8 text-pine dark:text-citrus" />
              <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">What Are Cookies?</h2>
            </div>
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-ink-soft leading-relaxed mb-4">
                Cookies are small text files that are placed on your device when you visit our website. They help us provide you with a better experience by remembering your preferences, understanding how you use our site, and improving our services.
              </p>
              <p className="text-ink-soft leading-relaxed">
                This Cookie Policy explains what cookies are, how we use them, the types of cookies we use, and how you can control your cookie preferences.
              </p>
            </div>
          </section>

          {/* Types of Cookies */}
          <section className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <Settings className="w-8 h-8 text-pine dark:text-citrus" />
              <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Types of Cookies We Use</h2>
            </div>
            
            <div className="space-y-6">
              {/* Essential Cookies */}
              <div className="rounded-2xl border border-line bg-paper p-6 border-l-4 border-sage">
                <div className="flex items-center space-x-3 mb-3">
                  <CheckCircle className="w-6 h-6 text-pine dark:text-citrus" />
                  <h3 className="text-lg font-semibold text-ink">Essential Cookies</h3>
                </div>
                <p className="text-ink-soft mb-3">
                  These cookies are necessary for the website to function properly. They enable core functionality such as security, network management, and accessibility.
                </p>
                <p className="text-sm italic text-ink-soft">
                  <strong>Examples:</strong> Session cookies, authentication cookies, load balancing cookies
                </p>
                <p className="text-sm mt-2 font-semibold text-ink-soft">
                  ✓ Cannot be disabled
                </p>
              </div>

              {/* Functional Cookies */}
              <div className="rounded-2xl border border-line bg-paper p-6 border-l-4 border-pine">
                <div className="flex items-center space-x-3 mb-3">
                  <Settings className="w-6 h-6 text-pine dark:text-citrus" />
                  <h3 className="text-lg font-semibold text-ink">Functional Cookies</h3>
                </div>
                <p className="text-ink-soft mb-3">
                  These cookies allow us to remember your preferences and choices, such as your language preference, region, or theme settings (light/dark mode).
                </p>
                <p className="text-sm italic text-ink-soft">
                  <strong>Examples:</strong> Language preferences, theme settings, remembered login details
                </p>
                <p className="text-sm text-ink-soft mt-2 font-semibold">
                  ✓ Can be disabled (may affect functionality)
                </p>
              </div>

              {/* Analytics Cookies */}
              <div className="rounded-2xl border border-line bg-paper p-6 border-l-4 border-pine-light">
                <div className="flex items-center space-x-3 mb-3">
                  <BarChart className="w-6 h-6 text-pine dark:text-citrus" />
                  <h3 className="text-lg font-semibold text-ink">Analytics Cookies</h3>
                </div>
                <p className="text-ink-soft mb-3">
                  These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. This helps us improve our website and services.
                </p>
                <p className="text-sm italic text-ink-soft">
                  <strong>Examples:</strong> Google Analytics, page visit tracking, user behavior analysis
                </p>
                <p className="text-sm text-ink-soft mt-2 font-semibold">
                  ✓ Can be disabled
                </p>
              </div>

              {/* Marketing Cookies */}
              <div className="rounded-2xl border border-line bg-paper p-6 border-l-4 border-citrus">
                <div className="flex items-center space-x-3 mb-3">
                  <Eye className="w-6 h-6 text-pine dark:text-citrus" />
                  <h3 className="text-lg font-semibold text-ink">Marketing Cookies</h3>
                </div>
                <p className="text-ink-soft mb-3">
                  These cookies track your online activity to help us deliver more relevant advertising and measure the effectiveness of our marketing campaigns.
                </p>
                <p className="text-sm italic text-ink-soft">
                  <strong>Examples:</strong> Social media cookies, advertising network cookies, retargeting cookies
                </p>
                <p className="text-sm text-ink-soft mt-2 font-semibold">
                  ✓ Can be disabled
                </p>
              </div>
            </div>
          </section>

          {/* How We Use Cookies */}
          <section className="mb-12">
            <h2 className="mb-4 font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">How We Use Cookies</h2>
            
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-ink-soft mb-4">We use cookies for the following purposes:</p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Authentication:</strong> To keep you logged in and secure your account</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Preferences:</strong> To remember your settings and choices</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Analytics:</strong> To understand how you use our website and improve user experience</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Security:</strong> To detect and prevent fraudulent activity</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Performance:</strong> To optimize website loading and functionality</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-pine dark:text-citrus font-bold">•</span>
                  <span className="text-ink-soft"><strong>Marketing:</strong> To show you relevant content and advertisements</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Third-Party Cookies */}
          <section className="mb-12">
            <h2 className="mb-4 font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Third-Party Cookies</h2>
            
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-ink-soft mb-4">
                We may use third-party services that set cookies on our website. These include:
              </p>
              <div className="space-y-4">
                <div className="border-l-4 border-pine pl-4">
                  <h4 className="font-semibold text-ink mb-1">Google Analytics</h4>
                  <p className="text-sm text-ink-soft">
                    Helps us understand website traffic and user behavior
                  </p>
                </div>
                <div className="border-l-4 border-pine-light pl-4">
                  <h4 className="font-semibold text-ink mb-1">Social Media Platforms</h4>
                  <p className="text-sm text-ink-soft">
                    Facebook, Instagram, Twitter for social sharing and integration
                  </p>
                </div>
                <div className="border-l-4 border-sage pl-4">
                  <h4 className="font-semibold text-ink mb-1">Payment Processors</h4>
                  <p className="text-sm text-ink-soft">
                    Secure payment processing and fraud prevention
                  </p>
                </div>
              </div>
              <p className="text-ink-soft mt-4 text-sm">
                These third parties have their own privacy policies. We recommend reviewing their policies to understand how they use cookies.
              </p>
            </div>
          </section>

          {/* Managing Cookies */}
          <section className="mb-12">
            <div className="flex items-center space-x-3 mb-4">
              <Settings className="w-8 h-8 text-pine dark:text-citrus" />
              <h2 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Managing Your Cookie Preferences</h2>
            </div>
            
            <div className="space-y-6">
              <div className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="mb-3 text-lg font-semibold text-ink">Browser Settings</h3>
                <p className="text-ink-soft mb-4">
                  Most web browsers allow you to control cookies through their settings. You can:
                </p>
                <ul className="list-disc list-inside space-y-2 text-ink-soft">
                  <li>Block all cookies</li>
                  <li>Accept only first-party cookies</li>
                  <li>Delete cookies after each browsing session</li>
                  <li>View and delete individual cookies</li>
                </ul>
                <p className="mt-4 text-sm italic text-ink-soft">
                  Note: Blocking cookies may affect your ability to use certain features of our website.
                </p>
              </div>

              <div className="rounded-2xl border border-citrus/50 bg-citrus/10 p-6">
                <h3 className="mb-3 text-lg font-semibold text-ink">Browser-Specific Instructions</h3>
                <div className="space-y-2 text-ink-soft">
                  <p><strong>Chrome:</strong> Settings → Privacy and security → Cookies and other site data</p>
                  <p><strong>Firefox:</strong> Options → Privacy & Security → Cookies and Site Data</p>
                  <p><strong>Safari:</strong> Preferences → Privacy → Manage Website Data</p>
                  <p><strong>Edge:</strong> Settings → Cookies and site permissions → Cookies and site data</p>
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="mb-3 text-lg font-semibold text-ink">Opt-Out Options</h3>
                <p className="text-ink-soft mb-3">
                  You can opt out of specific types of cookies:
                </p>
                <ul className="space-y-2 text-ink-soft">
                  <li className="flex items-start space-x-2">
                    <span>•</span>
                    <span><strong>Google Analytics:</strong> <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-pine dark:text-citrus hover:underline">Google Analytics Opt-out Browser Add-on</a></span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span>•</span>
                    <span><strong>Advertising:</strong> <a href="http://www.youronlinechoices.com/" target="_blank" rel="noopener noreferrer" className="text-pine dark:text-citrus hover:underline">Your Online Choices</a></span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Cookie Duration */}
          <section className="mb-12">
            <h2 className="mb-4 font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Cookie Duration</h2>
            
            <div className="rounded-2xl border border-line bg-paper p-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-ink mb-2">Session Cookies</h4>
                  <p className="text-ink-soft">
                    Temporary cookies that are deleted when you close your browser. Used for essential website functionality.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-ink mb-2">Persistent Cookies</h4>
                  <p className="text-ink-soft">
                    Remain on your device for a set period or until you delete them. Used to remember your preferences and improve your experience on return visits.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Updates to Policy */}
          <section className="mb-12">
            <h2 className="mb-4 font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Updates to This Policy</h2>
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="text-ink-soft">
                We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or our business practices. We will notify you of any significant changes by posting the updated policy on our website with a new "Last Updated" date.
              </p>
            </div>
          </section>

          {/* Contact Information */}
          <section className="mb-12">
            <h2 className="mb-4 font-display text-2xl font-medium tracking-[-0.01em] text-ink sm:text-3xl">Questions About Cookies?</h2>
            <div className="rounded-2xl border border-citrus/50 bg-citrus/10 p-6">
              <p className="text-ink-soft mb-4">
                If you have questions about our use of cookies, please contact us:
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
