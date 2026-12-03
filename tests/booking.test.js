// tests/booking.test.js
import { describe, it, expect, beforeEach } from 'vitest';
import { RoomBookingSystem } from '../src/booking.js';

describe('RoomBookingSystem', () => {
  let bookingSystem;

  beforeEach(() => {
    bookingSystem = new RoomBookingSystem('Sala A', 10);
  });

  it('poprawnie inicjalizuje salę z podanymi parametrami', () => {
    expect(bookingSystem.roomName).toBe('Sala A');
    expect(bookingSystem.capacity).toBe(10);
    expect(bookingSystem.bookings).toEqual([]);
  });

  it('rzuca błąd przy próbie utworzenia sali o nieprawidłowej pojemności', () => {
    expect(() => new RoomBookingSystem('Sala B', 0)).toThrow('Nieprawidłowe parametry sali');
  });

  it('pozwala na rezerwację sali w wolnym terminie', () => {
    const start = new Date('2026-12-01T10:00:00');
    const end = new Date('2026-12-01T11:00:00');

    const booking = bookingSystem.bookRoom('Jan Kowalski', start, end);

    expect(booking).toEqual({ start, end, user: 'Jan Kowalski' });
    expect(bookingSystem.bookings).toHaveLength(1);
  });

  it('wykrywa konflikt przy nakładających się terminach rezerwacji', () => {
    const start1 = new Date('2026-12-01T10:00:00');
    const end1 = new Date('2026-12-01T12:00:00');
    bookingSystem.bookRoom('Jan Kowalski', start1, end1);

    const start2 = new Date('2026-12-01T11:00:00');
    const end2 = new Date('2026-12-01T13:00:00');

    expect(() => bookingSystem.bookRoom('Anna Nowak', start2, end2)).toThrow(
      'Sala jest już zarezerwowana w tym terminie'
    );
  });
});
