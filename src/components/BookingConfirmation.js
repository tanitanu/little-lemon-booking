import React from 'react';
import styles from './BookingConfirmation.module.css';

function BookingConfirmation({ bookingData, onNewBooking }) {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  return (
    <div className={styles.container}>
      <div className={styles.confirmationCard}>
        <div className={styles.successIcon}>✓</div>
        <h2>Booking Confirmed!</h2>
        <p className={styles.subtitle}>
          Thank you for your reservation at Little Lemon
        </p>

        <div className={styles.bookingDetails}>
          <div className={styles.detailRow}>
            <span className={styles.label}>Name:</span>
            <span className={styles.value}>
              {bookingData.firstName} {bookingData.lastName}
            </span>
          </div>

          <div className={styles.detailRow}>
            <span className={styles.label}>Email:</span>
            <span className={styles.value}>{bookingData.email}</span>
          </div>

          <div className={styles.detailRow}>
            <span className={styles.label}>Phone:</span>
            <span className={styles.value}>{bookingData.phone}</span>
          </div>

          <div className={styles.detailRow}>
            <span className={styles.label}>Date:</span>
            <span className={styles.value}>
              {formatDate(bookingData.date)}
            </span>
          </div>

          <div className={styles.detailRow}>
            <span className={styles.label}>Time:</span>
            <span className={styles.value}>
              {formatTime(bookingData.time)}
            </span>
          </div>

          <div className={styles.detailRow}>
            <span className={styles.label}>Guests:</span>
            <span className={styles.value}>{bookingData.guests}</span>
          </div>

          {bookingData.occasion && (
            <div className={styles.detailRow}>
              <span className={styles.label}>Occasion:</span>
              <span className={styles.value}>
                {bookingData.occasion.charAt(0).toUpperCase() + bookingData.occasion.slice(1)}
              </span>
            </div>
          )}

          {bookingData.specialRequests && (
            <div className={styles.detailRow}>
              <span className={styles.label}>Special Requests:</span>
              <span className={styles.value}>
                {bookingData.specialRequests}
              </span>
            </div>
          )}
        </div>

        <p className={styles.confirmationMessage}>
          A confirmation email has been sent to <strong>{bookingData.email}</strong>
        </p>

        <button onClick={onNewBooking} className={styles.newBookingButton}>
          Make Another Reservation
        </button>
      </div>
    </div>
  );
}

export default BookingConfirmation;