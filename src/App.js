import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import BookingForm from './components/BookingForm';
import BookingConfirmation from './components/BookingConfirmation';

function App() {
  const [bookingData, setBookingData] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleBookingSubmit = (data) => {
    setBookingData(data);
    setShowConfirmation(true);
  };

  const handleNewBooking = () => {
    setBookingData(null);
    setShowConfirmation(false);
  };

  return (
    <div className="App">
      <Header />
      <main className="app-main">
        {showConfirmation && bookingData ? (
          <BookingConfirmation 
            bookingData={bookingData} 
            onNewBooking={handleNewBooking}
          />
        ) : (
          <BookingForm onSubmit={handleBookingSubmit} />
        )}
      </main>
      <footer className="app-footer">
        <p>&copy; 2024 Little Lemon Restaurant. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;