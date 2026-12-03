// src/booking.js

/**
 * System rezerwacji sal konferencyjnych.
 */
export class RoomBookingSystem {
  constructor(roomName, capacity) {
    if (!roomName || capacity <= 0) {
      throw new Error('Nieprawidłowe parametry sali');
    }
    this.roomName = roomName;
    this.capacity = capacity;
    this.bookings = []; // Tablica obiektów { start: Date, end: Date, user: string }
  }

  isAvailable(startTime, endTime) {
    if (startTime >= endTime) {
      throw new Error('Czas zakończenia musi być późniejszy niż czas rozpoczęcia');
    }

    return !this.bookings.some(booking => {
      return (startTime < booking.end && endTime > booking.start);
    });
  }

  bookRoom(user, startTime, endTime) {
    if (!user) {
      throw new Error('Użytkownik jest wymagany');
    }

    if (!this.isAvailable(startTime, endTime)) {
      throw new Error('Sala jest już zarezerwowana w tym terminie');
    }

    const newBooking = { start: startTime, end: endTime, user };
    this.bookings.push(newBooking);
    return newBooking;
  }
}
