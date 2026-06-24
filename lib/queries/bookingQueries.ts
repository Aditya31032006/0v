import { query as defaultQuery } from "../db";

const runQuery = (executor: any, text: string, params?: any[]) => {
  if (typeof executor === "function") {
    return executor(text, params);
  }
  return executor.query(text, params);
};

export const bookingQueries = {
  /**
   * Fetches all pending bookings where renter_id is null (available items)
   */
  async getPendingBookings(executor: any = defaultQuery) {
    return runQuery(
      executor,
      `SELECT b.*, p.price_per_unit, p.unit as price_unit 
       FROM bookings b 
       LEFT JOIN booking_pricing p ON b.id = p.booking_id 
       WHERE b.renter_id IS NULL AND b.status = 'pending'
       ORDER BY b.created_at DESC`
    );
  },

  /**
   * Inserts a new booking record
   */
  async insertBooking(
    ownerId: string,
    productName: string,
    productDescription: string,
    startDate: string,
    durationValue: number,
    durationUnit: string,
    executor: any = defaultQuery
  ) {
    return runQuery(
      executor,
      `INSERT INTO bookings (owner_id, product_name, product_description, start_date, duration_value, duration_unit, status)
       VALUES ($1, $2, $3, $4, $5, $6, 'pending') RETURNING *`,
      [ownerId, productName, productDescription || "", startDate, durationValue, durationUnit]
    );
  },

  /**
   * Inserts pricing plans for a booking
   */
  async insertBookingPricing(
    bookingId: string,
    pricePerUnit: number,
    unit: string,
    executor: any = defaultQuery
  ) {
    return runQuery(
      executor,
      `INSERT INTO booking_pricing (booking_id, price_per_unit, unit)
       VALUES ($1, $2, $3)`,
      [bookingId, pricePerUnit, unit]
    );
  }
};
