import { Calendar, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import PageIntro from '../components/PageIntro';
import Reveal from '../components/Reveal';

interface AppointmentFormPageProps {
  onNavigate: (page: string) => void;
}

export default function AppointmentFormPage({ onNavigate }: AppointmentFormPageProps) {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    service_type: '',
    preferred_date: '',
    preferred_time: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSubmitMessage('');

    try {
      const { error } = await supabase.from('appointments').insert([formData]);

      if (error) throw error;

      setSubmitMessage(
        'Your appointment request has been submitted successfully! We will contact you shortly to confirm your appointment.'
      );
      setFormData({
        full_name: '',
        email: '',
        phone: '',
        service_type: '',
        preferred_date: '',
        preferred_time: '',
        message: '',
      });
    } catch (error) {
      setSubmitMessage('Failed to submit appointment request. Please try again or call us at 09167858034.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const timeSlots = [
    '8:00 AM',
    '9:00 AM',
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '1:00 PM',
    '2:00 PM',
    '3:00 PM',
    '4:00 PM',
    '5:00 PM',
    '6:00 PM',
    '7:00 PM',
  ];

  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  return (
    <div className="pb-4">
      <PageIntro
        compact
        eyebrow="Book a consultation"
        title="Book a Consultation"
        description="Schedule a consultation with our experienced pharmacists"
        back={{ label: 'Back to home', onClick: () => onNavigate('home') }}
      />

      <section className="py-12 sm:py-16">
        <div className="wrap">
          <Reveal className="mx-auto max-w-3xl">
            <div className="mb-8 rounded-3xl border border-citrus/50 bg-citrus/10 p-6">
              <h3 className="mb-2 font-display text-xl font-medium text-ink">What to Expect:</h3>
              <ul className="space-y-2 text-ink-soft">
                <li className="flex items-start">
                  <span className="mr-2 text-pine dark:text-citrus">•</span>
                  <span>One-on-one consultation with a licensed pharmacist</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-pine dark:text-citrus">•</span>
                  <span>Professional guidance on medications and health concerns</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-pine dark:text-citrus">•</span>
                  <span>Comprehensive medication review if needed</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-pine dark:text-citrus">•</span>
                  <span>Personalized recommendations and care plan</span>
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

                <div>
                  <label htmlFor="service_type" className="block text-sm font-semibold text-ink-soft mb-2">
                    Type of Service *
                  </label>
                  <select
                    id="service_type"
                    name="service_type"
                    value={formData.service_type}
                    onChange={handleChange}
                    required
                    className="field"
                  >
                    <option value="">Select a service</option>
                    <option value="Pharmaceutical Counselling">Pharmaceutical Counselling</option>
                    <option value="Medication Review">Medication Review</option>
                    <option value="Prescription Consultation">Prescription Consultation</option>
                    <option value="Skincare Consultation">Skincare Consultation</option>
                    <option value="Vitamin & Supplement Guidance">Vitamin & Supplement Guidance</option>
                    <option value="Walking Aids Fitting">Walking Aids Fitting</option>
                    <option value="General Health Consultation">General Health Consultation</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="preferred_date" className="block text-sm font-semibold text-ink-soft mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      id="preferred_date"
                      name="preferred_date"
                      value={formData.preferred_date}
                      onChange={handleChange}
                      min={getMinDate()}
                      required
                      className="field"
                    />
                  </div>

                  <div>
                    <label htmlFor="preferred_time" className="block text-sm font-semibold text-ink-soft mb-2">
                      Preferred Time *
                    </label>
                    <select
                      id="preferred_time"
                      name="preferred_time"
                      value={formData.preferred_time}
                      onChange={handleChange}
                      required
                      className="field"
                    >
                      <option value="">Select a time</option>
                      {timeSlots.map((time) => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-ink-soft mb-2">
                    Additional Information
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="field"
                    placeholder="Please share any specific concerns or questions you'd like to discuss..."
                  />
                </div>

                <div className="rounded-2xl border border-line bg-paper-2/50 p-4">
                  <p className="text-sm text-ink-soft">
                    <strong>Note:</strong> This is a request for an appointment. Our team will contact you within 24
                    hours to confirm your appointment time and answer any questions.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full disabled:opacity-60"
                >
                  {loading ? 'Submitting...' : 'Submit Appointment Request'}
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
              <p className="text-ink-soft mb-4">Prefer to call? We're happy to help!</p>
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
