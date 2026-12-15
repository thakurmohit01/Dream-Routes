/**
 * Mock backend API for Dream Routes client demo.
 * Stores bookings in localStorage with simulated network latency.
 * Pages must only call functions exported here — never touch localStorage directly.
 */

import {
  CANCELLATION_SLABS,
  PRICING_RULES,
  getPackageBySlug,
} from './data.js';

const STORAGE_KEY = 'dr_demo_bookings_v1';

function delay(ms = 320) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function readStore() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStore(bookings) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    throw new Error(
      'Unable to save booking in this browser. Please check that storage is enabled and try again.'
    );
  }
}

function normalizePhone(phone) {
  return String(phone || '').replace(/\D/g, '').slice(-10);
}

function generateBookingId(existing) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const existingIds = new Set(existing.map((b) => b.id));
  for (let attempt = 0; attempt < 20; attempt += 1) {
    let code = '';
    for (let i = 0; i < 6; i += 1) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
    const id = `DR-${code}`;
    if (!existingIds.has(id)) return id;
  }
  return `DR-${String(Date.now()).slice(-6)}`;
}

function generatePaymentRef(method) {
  const prefix =
    method === 'UPI' ? 'UPI' : method === 'Card' ? 'CRD' : 'NBK';
  const rand = Math.floor(10000000 + Math.random() * 90000000);
  return `DEMO-${prefix}-${rand}`;
}

function computeQuoteSync({
  slug,
  categoryId = 'deluxe',
  adults = 2,
  children6to12 = 0,
  under6 = 0,
  rooms = 1,
}) {
  const pkg = getPackageBySlug(slug);
  if (!pkg) {
    throw new Error('Selected package was not found. Please pick a package from the list.');
  }

  const category =
    pkg.categories.find((c) => c.id === categoryId) || pkg.categories[1] || pkg.categories[0];

  const safeAdults = Math.max(1, Math.min(20, Number(adults) || 1));
  const safeChildren = Math.max(0, Math.min(20, Number(children6to12) || 0));
  const safeUnder6 = Math.max(0, Math.min(10, Number(under6) || 0));
  const safeRooms = Math.max(1, Math.min(10, Number(rooms) || 1));

  const adultRate = category.pricePerPerson;
  const childRate = Math.round(adultRate * PRICING_RULES.childRateMultiplier);

  const adultsTotal = safeAdults * adultRate;
  const childrenTotal = safeChildren * childRate;
  const under6Total = 0;
  const totalAmount = adultsTotal + childrenTotal + under6Total;
  const advanceAmount = Math.round((totalAmount * PRICING_RULES.advancePercent) / 100);
  const balanceOnAdvance = totalAmount - advanceAmount;

  return {
    packageSlug: pkg.slug,
    packageTitle: pkg.title,
    days: pkg.days,
    nights: pkg.nights,
    categoryId: category.id,
    categoryName: category.name,
    hotelsSummary: category.hotelsSummary,
    adults: safeAdults,
    children6to12: safeChildren,
    under6: safeUnder6,
    rooms: safeRooms,
    adultRate,
    childRate,
    adultsTotal,
    childrenTotal,
    under6Total,
    totalAmount,
    advancePercent: PRICING_RULES.advancePercent,
    advanceAmount,
    balanceOnAdvance,
  };
}

/**
 * Calculate live price quote for a trip configuration.
 */
export async function quote(params) {
  await delay(180);
  return computeQuoteSync(params);
}

/**
 * Calculate cancellation fee and refund preview based on days before travel.
 * Slabs:
 *  - More than 45 days: 20%
 *  - 45 to 30 days: 35%
 *  - 30 to 10 days: 50%
 *  - Under 10 days: no refund (100%)
 */
export function cancellationFee(booking, now = new Date()) {
  if (!booking || !booking.travelDate) {
    throw new Error('Booking travel date is missing.');
  }

  const travel = new Date(`${booking.travelDate}T00:00:00`);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffMs = travel.getTime() - today.getTime();
  const daysBefore = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  let slab;
  if (daysBefore > 45) {
    slab = CANCELLATION_SLABS[0]; // 20%
  } else if (daysBefore >= 30) {
    slab = CANCELLATION_SLABS[1]; // 35%
  } else if (daysBefore >= 10) {
    slab = CANCELLATION_SLABS[2]; // 50%
  } else {
    slab = CANCELLATION_SLABS[3]; // 100% (no refund)
  }

  const totalAmount = Number(booking.totalAmount) || 0;
  const amountPaid = Number(booking.amountPaid) || 0;
  const feeAmount = Math.round((totalAmount * slab.feePercent) / 100);
  const refundAmount = Math.max(0, amountPaid - feeAmount);

  return {
    daysBefore,
    slabLabel: slab.label,
    feePercent: slab.feePercent,
    feeAmount,
    amountPaid,
    refundAmount,
    noRefund: slab.feePercent >= 100 || refundAmount === 0,
  };
}

/**
 * Create a new simulated booking and store it on this device.
 */
export async function createBooking(payload) {
  await delay(900);

  const q = computeQuoteSync({
    slug: payload.slug,
    categoryId: payload.categoryId,
    adults: payload.adults,
    children6to12: payload.children6to12,
    under6: payload.under6,
    rooms: payload.rooms,
  });

  if (!payload.travelDate) {
    throw new Error('Please choose a travel date before paying.');
  }
  if (!payload.leadName || !payload.leadName.trim()) {
    throw new Error('Please enter the lead traveller’s name.');
  }
  const phone = normalizePhone(payload.phone);
  if (phone.length !== 10) {
    throw new Error('Please enter a valid 10-digit mobile number.');
  }
  if (!payload.email || !payload.email.includes('@')) {
    throw new Error('Please enter a valid email address.');
  }

  const paymentOption = payload.paymentOption === 'full' ? 'full' : 'advance';
  const paymentMethod = ['UPI', 'Card', 'Net banking'].includes(payload.paymentMethod)
    ? payload.paymentMethod
    : 'UPI';

  const amountPaid = paymentOption === 'full' ? q.totalAmount : q.advanceAmount;
  const balanceDue = Math.max(0, q.totalAmount - amountPaid);

  const existing = readStore();
  const id = generateBookingId(existing);

  const booking = {
    id,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    packageSlug: q.packageSlug,
    packageTitle: q.packageTitle,
    days: q.days,
    nights: q.nights,
    categoryId: q.categoryId,
    categoryName: q.categoryName,
    hotelsSummary: q.hotelsSummary,
    travelDate: payload.travelDate,
    adults: q.adults,
    children6to12: q.children6to12,
    under6: q.under6,
    rooms: q.rooms,
    leadName: payload.leadName.trim(),
    phone,
    email: payload.email.trim(),
    specialRequests: (payload.specialRequests || '').trim(),
    adultRate: q.adultRate,
    childRate: q.childRate,
    adultsTotal: q.adultsTotal,
    childrenTotal: q.childrenTotal,
    totalAmount: q.totalAmount,
    paymentOption,
    paymentMethod,
    paymentRef: generatePaymentRef(paymentMethod),
    amountPaid,
    balanceDue,
    cancellation: null,
  };

  existing.unshift(booking);
  writeStore(existing);
  return booking;
}

/**
 * List all bookings saved on this device, newest first.
 */
export async function listBookings() {
  await delay(260);
  return readStore();
}

/**
 * Fetch a single booking by ID.
 */
export async function getBooking(id) {
  await delay(240);
  const target = String(id || '').trim().toUpperCase();
  const found = readStore().find((b) => b.id.toUpperCase() === target);
  if (!found) {
    throw new Error(
      `Booking "${target || id}" was not found on this device. Check the booking ID or make a new booking.`
    );
  }
  return found;
}

/**
 * Look up a booking by Booking ID and 10-digit phone number.
 */
export async function lookupBooking(id, phone) {
  await delay(350);
  const targetId = String(id || '').trim().toUpperCase();
  const targetPhone = normalizePhone(phone);

  if (!targetId) {
    throw new Error('Please enter your Booking ID (for example, DR-XXXXXX).');
  }
  if (targetPhone.length !== 10) {
    throw new Error('Please enter the 10-digit phone number used while booking.');
  }

  const found = readStore().find(
    (b) => b.id.toUpperCase() === targetId && normalizePhone(b.phone) === targetPhone
  );

  if (!found) {
    throw new Error(
      'No matching booking was found on this device. Double-check the Booking ID (DR-XXXXXX) and 10-digit phone number.'
    );
  }
  return found;
}

/**
 * Cancel a confirmed booking and record the cancellation summary.
 */
export async function cancelBooking(id) {
  await delay(450);
  const targetId = String(id || '').trim().toUpperCase();
  const bookings = readStore();
  const idx = bookings.findIndex((b) => b.id.toUpperCase() === targetId);

  if (idx === -1) {
    throw new Error('Booking not found. Please refresh and try again.');
  }

  const booking = bookings[idx];
  if (booking.status === 'cancelled') {
    return booking;
  }

  const preview = cancellationFee(booking);
  const updated = {
    ...booking,
    status: 'cancelled',
    balanceDue: 0,
    cancellation: {
      cancelledAt: new Date().toISOString(),
      ...preview,
    },
  };

  bookings[idx] = updated;
  writeStore(bookings);
  return updated;
}
