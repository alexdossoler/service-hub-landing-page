import React, { useState } from 'react';
import { Check, Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/Button';
import { FEATURE_OPTIONS, FormData } from '../types';
import { CONTACT_PHONE_HREF } from '../constants';

const INITIAL_DATA: FormData = {
  name: '',
  phone: '',
  email: '',
  businessType: '',
  goal: 'leads',
  currentLink: '',
  features: [],
  deadline: '',
  budget: '',
  details: '',
};

export const QuoteForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (featureId: string) => {
    setFormData(prev => {
      const features = prev.features.includes(featureId)
        ? prev.features.filter(f => f !== featureId)
        : [...prev.features, featureId];
      return { ...prev, features };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch('http://localhost:3001/api/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit quote request');
      }

      setSubmitted(true);
      window.scrollTo({ top: document.getElementById('quote-section')?.offsetTop, behavior: 'smooth' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div id="quote-section" className="w-full bg-neutral-900 py-16 px-4">
        <div className="max-w-2xl mx-auto bg-neutral-800 rounded-xl p-8 border border-brand-gold/30 shadow-glow-gold text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-900/50 mb-6">
            <CheckCircle2 className="w-8 h-8 text-green-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">Request Received!</h2>
          <p className="text-neutral-300 mb-8 text-lg">
            Thanks {formData.name || 'friend'}. I've received your details. I will review your requirements and text you at <span className="text-brand-gold font-mono">{formData.phone}</span> shortly with examples and a quote.
          </p>
          <Button variant="outline" onClick={() => setSubmitted(false)}>
            Send Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <section id="quote-section" className="w-full bg-neutral-900 py-16 px-4 border-t border-neutral-800">
      <div className="max-w-4xl mx-auto">
        
        {/* Checklist Section */}
        <div className="mb-12 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-gold mb-6">
            To get an accurate quote, send:
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Your business type + goal (leads, bookings, sales)",
              "Any link (or \"none yet\")",
              "Features needed: pages, booking, payments, forms, SEO",
              "Deadline and budget range (if you have one)"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 bg-black/30 p-4 rounded-lg border border-white/5">
                <Check className="w-5 h-5 text-brand-gold mt-0.5 flex-shrink-0" />
                <span className="text-neutral-200 text-sm md:text-base">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Form Section */}
        <div className="bg-neutral-950 p-6 md:p-8 rounded-xl border border-neutral-800 shadow-2xl">
          {error && (
            <div className="mb-6 p-4 bg-red-900/30 border border-red-500/50 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
              <p className="text-red-300">{error}</p>
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Name</label>
                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-md px-4 py-3 text-white focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Phone <span className="text-red-500">*</span></label>
                <input
                  required
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-md px-4 py-3 text-white focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition"
                  placeholder="(555) 123-4567"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-400">Email (Optional)</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-md px-4 py-3 text-white focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition"
                placeholder="john@example.com"
              />
            </div>

            {/* Business Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Business Type</label>
                <input
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-md px-4 py-3 text-white focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition"
                  placeholder="e.g. Landscaping, Salon..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Primary Goal</label>
                <select
                  name="goal"
                  value={formData.goal}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-md px-4 py-3 text-white focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition"
                >
                  <option value="leads">Get More Leads</option>
                  <option value="bookings">Get More Bookings</option>
                  <option value="sales">Increase Sales</option>
                  <option value="info">Information / Portfolio</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-400">Current Link</label>
              <input
                name="currentLink"
                value={formData.currentLink}
                onChange={handleInputChange}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-md px-4 py-3 text-white focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition"
                placeholder="none yet"
              />
            </div>

            {/* Features Checkboxes */}
            <div className="space-y-3">
              <label className="text-sm font-medium text-neutral-400 block">Features Needed</label>
              <div className="flex flex-wrap gap-3">
                {FEATURE_OPTIONS.map((feature) => (
                  <label 
                    key={feature.id}
                    className={`cursor-pointer px-4 py-2 rounded-full border text-sm transition-all select-none
                      ${formData.features.includes(feature.id) 
                        ? 'bg-brand-gold text-black border-brand-gold font-bold' 
                        : 'bg-neutral-900 text-neutral-400 border-neutral-700 hover:border-neutral-500'}`}
                  >
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={formData.features.includes(feature.id)}
                      onChange={() => handleCheckboxChange(feature.id)}
                    />
                    {feature.label}
                  </label>
                ))}
              </div>
            </div>

            {/* Timeline & Budget */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Deadline</label>
                <input
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-md px-4 py-3 text-white focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition"
                  placeholder="e.g. 2 weeks"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-neutral-400">Budget Range</label>
                <input
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-md px-4 py-3 text-white focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition"
                  placeholder="Optional"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-neutral-400">Additional Details</label>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleInputChange}
                rows={3}
                className="w-full bg-neutral-900 border border-neutral-700 rounded-md px-4 py-3 text-white focus:ring-2 focus:ring-brand-gold focus:border-transparent outline-none transition resize-none"
                placeholder="Tell me a bit more about what you envision..."
              />
            </div>

            <div className="pt-4 flex flex-col md:flex-row gap-4">
              <Button type="submit" variant="gold" fullWidth disabled={loading}>
                {loading ? 'Sending...' : 'Request a Quote'}
              </Button>
              <a href={CONTACT_PHONE_HREF} className="w-full md:w-auto">
                <Button type="button" variant="secondary" fullWidth>
                  Text Me Now
                </Button>
              </a>
            </div>
            
            <p className="text-center text-xs text-neutral-500 flex items-center justify-center gap-1">
              <AlertCircle className="w-3 h-3" />
              Your information is private. No spam.
            </p>

          </form>
        </div>
      </div>
    </section>
  );
};