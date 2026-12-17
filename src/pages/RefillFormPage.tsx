import { Pill, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';

interface RefillFormPageProps {
  onNavigate: (page: string) => void;
}

export default function RefillFormPage({ onNavigate }: RefillFormPageProps) {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    prescription_number: '',
    medication_name: '',
    prescribing_doctor: '',
    additional_notes: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitMessage('');

    try {
      const { error } = await supabase.from('prescription_refills').insert([formData]);

      if (error) throw error;

      setSubmitMessage(
        'Your refill request has been submitted successfully! We will contact you when your prescription is ready for pickup.'
      );
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        prescription_number: '',
        medication_name: '',
        prescribing_doctor: '',
        additional_notes: '',
      });
    } catch (error) {
      setSubmitMessage('Failed to submit refill request. Please try again or call us at 09167858034.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pb-4">
      <PageIntro
        compact
        eyebrow="Request a refill"
        title="Prescription Refill Request"
        description="Submit your prescription refill request online and we'll have it ready for pickup"
        back={{ label: 'Back to home', onClick: () => onNavigate('home') }}
      />

      <section className="py-12 sm:py-16">
        <div className="wrap">
          <Reveal className="mx-auto max-w-3xl">
            <div className="mb-8 rounded-3xl border border-citrus/50 bg-citrus/10 p-6">
              <h3 className="mb-2 font-display text-xl font-medium text-ink">Before You Submit:</h3>
              <ul className="space-y-2 text-ink-soft">
                <li className="flex items-start">
                  <span className="mr-2 text-pine dark:text-citrus">•</span>
                  <span>Have your prescription number ready (found on your medication bottle)</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-pine dark:text-citrus">•</span>
                  <span>Make sure you have refills remaining on your prescription</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-pine dark:text-citrus">•</span>
                  <span>Allow 24-48 hours for processing</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-pine dark:text-citrus">•</span>
                  <span>We will contact you when your prescription is ready</span>
                </li>
              </ul>
            </div>

            <div className="rounded-[2rem] border border-line bg-paper p-6 shadow-lift sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="full_name" className="block text-sm font-semibold text-ink-soft mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="full_name"
                      name="full_name"
                      value={formData.full_name}
                      onChange={handleChange}
                      required
                      className="field"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-ink-soft mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="field"
                      placeholder="09167858034"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-ink-soft mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="field"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="border-t border-line pt-6">
                  <h3 className="mb-4 font-display text-xl font-medium text-ink">Prescription Information</h3>

                  <div className="space-y-6">
                    <div>
                      <label htmlFor="prescription_number" className="block text-sm font-semibold text-ink-soft mb-2">
                        Prescription Number
                      </label>
                      <input
                        type="text"
                        id="prescription_number"
                        name="prescription_number"
                        value={formData.prescription_number}
                        onChange={handleChange}
                        className="field"
                        placeholder="RX123456"
                      />
                      <p className="mt-1 text-sm text-ink-soft">
                        Found on your prescription bottle label
                      </p>
                    </div>

                    <div>
                      <label htmlFor="medication_name" className="block text-sm font-semibold text-ink-soft mb-2">
                        Medication Name *
                      </label>
                      <input
                        type="text"
                        id="medication_name"
                        name="medication_name"
                        value={formData.medication_name}
                        onChange={handleChange}
                        required
                        className="field"
                        placeholder="e.g., Amoxicillin 500mg"
                      />
                    </div>

                    <div>
                      <label htmlFor="prescribing_doctor" className="block text-sm font-semibold text-ink-soft mb-2">
                        Prescribing Doctor
                      </label>
                      <input
                        type="text"
                        id="prescribing_doctor"
                        name="prescribing_doctor"
                        value={formData.prescribing_doctor}
                        onChange={handleChange}
                        className="field"
                        placeholder="Dr. Smith"
                      />
                    </div>

                    <div>
                      <label htmlFor="additional_notes" className="block text-sm font-semibold text-ink-soft mb-2">
                        Additional Notes
                      </label>
                      <textarea
                        id="additional_notes"
                        name="additional_notes"
                        value={formData.additional_notes}
                        onChange={handleChange}
                        rows={4}
                        className="field"
                        placeholder="Any special instructions or questions..."
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full disabled:opacity-60"
                >
                  {loading ? 'Submitting...' : 'Submit Refill Request'}
                </button>

                {submitMessage && (
                  <div
                    className={`rounded-2xl border px-4 py-3 text-sm font-medium ${
                      submitMessage.includes('success')
                        ? 'border-pine/30 bg-pine/10 text-pine dark:border-citrus/30 dark:bg-citrus/10 dark:text-citrus'
                        : 'border-red-300 bg-red-50 text-red-800 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300'
                    }`}
                  >
                    {submitMessage}
                  </div>
                )}
              </form>
            </div>

            <div className="mt-8 text-center">
              <p className="text-ink-soft mb-4">Need help or have questions?</p>
              <a
                href="tel:09167858034"
                className="font-display text-2xl font-medium text-pine underline-offset-4 hover:underline dark:text-citrus"
              >
                Call us at 09167858034
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
