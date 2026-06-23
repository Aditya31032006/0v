import { query as defaultQuery } from "../db";

const runQuery = (executor: any, text: string, params?: any[]) => {
  if (typeof executor === "function") {
    return executor(text, params);
  }
  return executor.query(text, params);
};

export const addressQueries = {
  /**
   * Retrieves all addresses belonging to a specific user
   */
  async getAddressesByUserId(userId: string, executor: any = defaultQuery) {
    return runQuery(
      executor,
      "SELECT * FROM addresses WHERE user_id = $1 ORDER BY created_at DESC",
      [userId]
    );
  },

  /**
   * Inserts a new user address
   */
  async insertAddress(
    userId: string,
    label: string,
    line1: string,
    line2: string,
    city: string,
    state: string,
    country: string,
    pincode: string,
    executor: any = defaultQuery
  ) {
    return runQuery(
      executor,
      `INSERT INTO addresses (user_id, address_label, address_line_1, address_line_2, city, state, country, pincode)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [userId, label || "Home", line1, line2 || "", city, state, country, pincode]
    );
  },

  /**
   * Retrieves a single address by id and user ownership
   */
  async getAddressByIdAndUserId(addressId: string, userId: string, executor: any = defaultQuery) {
    return runQuery(
      executor,
      "SELECT * FROM addresses WHERE id = $1 AND user_id = $2",
      [addressId, userId]
    );
  },

  /**
   * Performs partial updates on an address
   */
  async updateAddress(
    addressId: string,
    userId: string,
    fields: {
      address_label?: string | null;
      address_line_1?: string | null;
      address_line_2?: string | null;
      city?: string | null;
      state?: string | null;
      country?: string | null;
      pincode?: string | null;
      is_default?: boolean | null;
    },
    executor: any = defaultQuery
  ) {
    return runQuery(
      executor,
      `UPDATE addresses 
       SET address_label = COALESCE($1, address_label),
           address_line_1 = COALESCE($2, address_line_1),
           address_line_2 = COALESCE($3, address_line_2),
           city = COALESCE($4, city),
           state = COALESCE($5, state),
           country = COALESCE($6, country),
           pincode = COALESCE($7, pincode),
           is_default = COALESCE($8, is_default)
       WHERE id = $9 AND user_id = $10 
       RETURNING *`,
      [
        fields.address_label !== undefined ? fields.address_label : null,
        fields.address_line_1 !== undefined ? fields.address_line_1 : null,
        fields.address_line_2 !== undefined ? fields.address_line_2 : null,
        fields.city !== undefined ? fields.city : null,
        fields.state !== undefined ? fields.state : null,
        fields.country !== undefined ? fields.country : null,
        fields.pincode !== undefined ? fields.pincode : null,
        fields.is_default !== undefined ? fields.is_default : null,
        addressId,
        userId
      ]
    );
  },

  /**
   * Sets all addresses for a given user as non-default (is_default = false)
   */
  async setAllAddressesNonDefault(userId: string, executor: any = defaultQuery) {
    return runQuery(
      executor,
      "UPDATE addresses SET is_default = false WHERE user_id = $1",
      [userId]
    );
  },

  /**
   * Sets a specific address as default (is_default = true)
   */
  async setAddressDefault(addressId: string, userId: string, executor: any = defaultQuery) {
    return runQuery(
      executor,
      "UPDATE addresses SET is_default = true WHERE id = $1 AND user_id = $2",
      [addressId, userId]
    );
  },

  /**
   * Retrieves the default address for a specific user
   */
  async getDefaultAddressByUserId(userId: string, executor: any = defaultQuery) {
    return runQuery(
      executor,
      "SELECT * FROM addresses WHERE user_id = $1 AND is_default = true LIMIT 1",
      [userId]
    );
  },

  /**
   * Deletes an address by id and ownership
   */
  async deleteAddress(addressId: string, userId: string, executor: any = defaultQuery) {
    return runQuery(
      executor,
      "DELETE FROM addresses WHERE id = $1 AND user_id = $2",
      [addressId, userId]
    );
  }
};
