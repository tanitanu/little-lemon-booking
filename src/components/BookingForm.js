import React, { useState } from 'react';
import styles from './BookingForm.module.css';

function BookingForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '1',
    occasion: '',
    specialRequests: ''
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10,}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Phone number must be at least 10 digits';
    }
    if (!formData.date) {
      newErrors.date = 'Date is required';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Date must be in the future';
      }
    }
    if (!formData.time) {
      newErrors.time = 'Time is required';
    }
    if (!formData.guests) {
      newErrors.guests = 'Number of guests is required';
    } else if (formData.guests < 1 || formData.guests > 10) {
      newErrors.guests = 'Please select 1-10 guests';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      onSubmit(formData);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.formWrapper}>
        <h2>Reserve a Table</h2>
        <p className={styles.subtitle}>Book your table at Little Lemon</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="firstName">First Name *</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={!!errors.firstName}
                aria-describedby={errors.firstName ? "firstName-error" : undefined}
                className={errors.firstName ? styles.inputError : ''}
              />
              {errors.firstName && (
                <span id="firstName-error" className={styles.error}>
                  {errors.firstName}
                </span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="lastName">Last Name *</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={!!errors.lastName}
                aria-describedby={errors.lastName ? "lastName-error" : undefined}
                className={errors.lastName ? styles.inputError : ''}
              />
              {errors.lastName && (
                <span id="lastName-error" className={styles.error}>
                  {errors.lastName}
                </span>
              )}
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                className={errors.email ? styles.inputError : ''}
              />
              {errors.email && (
                <span id="email-error" className={styles.error}>
                  {errors.email}
                </span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="phone">Phone *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="(123) 456-7890"
                aria-required="true"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                className={errors.phone ? styles.inputError : ''}
              />
              {errors.phone && (
                <span id="phone-error" className={styles.error}>
                  {errors.phone}
                </span>
              )}
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="date">Date *</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={!!errors.date}
                aria-describedby={errors.date ? "date-error" : undefined}
                className={errors.date ? styles.inputError : ''}
              />
              {errors.date && (
                <span id="date-error" className={styles.error}>
                  {errors.date}
                </span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="time">Time *</label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={!!errors.time}
                aria-describedby={errors.time ? "time-error" : undefined}
                className={errors.time ? styles.inputError : ''}
              />
              {errors.time && (
                <span id="time-error" className={styles.error}>
                  {errors.time}
                </span>
              )}
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="guests">Number of Guests *</label>
              <select
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={!!errors.guests}
                aria-describedby={errors.guests ? "guests-error" : undefined}
                className={errors.guests ? styles.inputError : ''}
              >
                <option value="">Select guests</option>
                {[...Array(10)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {`${i + 1} ${i + 1 === 1 ? 'Guest' : 'Guests'}`}
                  </option>
                ))}
              </select>
              {errors.guests && (
                <span id="guests-error" className={styles.error}>
                  {errors.guests}
                </span>
              )}
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="occasion">Occasion</label>
              <select
                id="occasion"
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
              >
                <option value="">Select occasion</option>
                <option value="birthday">Birthday</option>
                <option value="anniversary">Anniversary</option>
                <option value="business">Business Meeting</option>
                <option value="casual">Casual Dinner</option>
              </select>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="specialRequests">Special Requests</label>
            <textarea
              id="specialRequests"
              name="specialRequests"
              value={formData.specialRequests}
              onChange={handleChange}
              placeholder="Any dietary restrictions or special requests?"
              rows="4"
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Reserve Table
          </button>
        </form>
      </div>
    </div>
  );
}

export default BookingForm;