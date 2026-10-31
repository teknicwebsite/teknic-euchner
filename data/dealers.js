/**
 * Authorised dealers now live in WordPress (Dealers > Add New).
 * This list is kept empty on purpose: lib/dealers.js reads WordPress
 * and adds those dealers. The old list is saved in ~/Desktop/teknic-backup/.
 * Fields: id, region, state, city, name, address, contactPerson, phone, tel (optional)
 */
export const DEALERS_FLAT = [];