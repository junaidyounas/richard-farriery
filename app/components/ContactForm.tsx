'use client';

import { useState, FormEvent } from 'react';
import { SERVICE_TYPES } from '../lib/constants';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  horseName: string;
  serviceType: string;
  location: string;
  preferredDate: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  horseName?: string;
  serviceType?: string;
  location?: string;
  preferredDate?: string;
  message?: string;
}

const initialFormData: FormData = {
  fullName: '',
  email: '',
  phone: '',
  horseName: '',
  serviceType: '',
  location: '',
  preferredDate: '',
  message: '',
};

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Please enter your full name';
  }

  if (!data.email.trim()) {
    errors.email = 'Please enter your email address';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address';
  }

  if (!data.phone.trim()) {
    errors.phone = 'Please enter your phone number';
  } else if (!/^[\d\s+()-]{10,}$/.test(data.phone.replace(/\s/g, ''))) {
    errors.phone = 'Please enter a valid phone number';
  }

  if (!data.horseName.trim()) {
    errors.horseName = 'Please enter your horse\'s name';
  }

  if (!data.serviceType) {
    errors.serviceType = 'Please select a service type';
  }

  if (!data.location.trim()) {
    errors.location = 'Please enter your location or town';
  }

  return errors;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    const subject = encodeURIComponent(
      `Booking Request from ${formData.fullName}`,
    );
    const body = encodeURIComponent(
      `Full Name: ${formData.fullName}
Email: ${formData.email}
Phone: ${formData.phone}
Horse Name: ${formData.horseName}
Service Type: ${formData.serviceType}
Location/Town: ${formData.location}
Preferred Date: ${formData.preferredDate || 'Not specified'}
Message: ${formData.message || 'None'}`,
    );

    window.location.href = `mailto:info@rjpfarriery.co.uk?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setIsSubmitting(false);
    setFormData(initialFormData);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-forest p-8 text-center text-cream">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gold">
          <svg
            className="h-8 w-8 text-forest"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h3 className="font-display text-2xl font-bold">Thank You!</h3>
        <p className="mt-2 font-body text-cream/80">
          Your booking request has been prepared. If your email client
          didn&apos;t open automatically, please call Richard directly on{' '}
          <a href="tel:+447957269113" className="text-gold hover:underline">
            +44 7957 269113
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-lg bg-gold px-6 py-2 font-body font-semibold text-forest transition-colors hover:bg-gold/90"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  const inputClasses =
    'w-full rounded-lg border border-mist bg-white px-4 py-3 font-body text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/20 transition-colors';
  const labelClasses =
    'block font-body text-sm font-semibold text-charcoal mb-1.5';
  const errorClasses = 'mt-1 font-body text-xs text-red-600';

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <h2 className="font-display text-2xl font-bold text-charcoal">
        Booking Enquiry Form
      </h2>
      <p className="font-body text-sm text-charcoal/70">
        Complete the form below and we&apos;ll get back to you to confirm your
        appointment. All fields marked with * are required.
      </p>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClasses}>
            Full Name *
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className={inputClasses}
            placeholder="Your full name"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
          />
          {errors.fullName && (
            <p id="fullName-error" className={errorClasses} role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClasses}>
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={inputClasses}
            placeholder="your@email.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p id="email-error" className={errorClasses} role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={inputClasses}
            placeholder="07XXX XXXXXX"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'phone-error' : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className={errorClasses} role="alert">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="horseName" className={labelClasses}>
            Horse Name *
          </label>
          <input
            type="text"
            id="horseName"
            name="horseName"
            value={formData.horseName}
            onChange={handleChange}
            className={inputClasses}
            placeholder="Your horse's name"
            aria-invalid={!!errors.horseName}
            aria-describedby={errors.horseName ? 'horseName-error' : undefined}
          />
          {errors.horseName && (
            <p id="horseName-error" className={errorClasses} role="alert">
              {errors.horseName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="serviceType" className={labelClasses}>
            Service Type *
          </label>
          <select
            id="serviceType"
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
            className={inputClasses}
            aria-invalid={!!errors.serviceType}
            aria-describedby={
              errors.serviceType ? 'serviceType-error' : undefined
            }
          >
            <option value="">Select a service</option>
            {SERVICE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.serviceType && (
            <p id="serviceType-error" className={errorClasses} role="alert">
              {errors.serviceType}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="location" className={labelClasses}>
            Location / Town *
          </label>
          <input
            type="text"
            id="location"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className={inputClasses}
            placeholder="e.g. Bromsgrove"
            aria-invalid={!!errors.location}
            aria-describedby={errors.location ? 'location-error' : undefined}
          />
          {errors.location && (
            <p id="location-error" className={errorClasses} role="alert">
              {errors.location}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="preferredDate" className={labelClasses}>
            Preferred Date
          </label>
          <input
            type="date"
            id="preferredDate"
            name="preferredDate"
            value={formData.preferredDate}
            onChange={handleChange}
            className={inputClasses}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClasses}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={4}
            className={inputClasses}
            placeholder="Any additional details about your horse or requirements..."
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-lg bg-forest px-8 py-4 font-body font-semibold text-cream transition-colors hover:bg-forest/90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? 'Sending…' : 'Submit Booking Request'}
      </button>
    </form>
  );
}
