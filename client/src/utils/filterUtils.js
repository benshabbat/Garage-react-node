/** Case-sensitive "includes" over a list of (possibly missing) values. */
const anyIncludes = (values, term) => values.some((v) => v?.toString().includes(term));

/**
 * Car filter function for search — shared by admin Cars table and user My Cars table.
 * Includes owner.username so admins can filter by owner name.
 */
export const carFilterFn = (item, value) =>
  anyIncludes([item.owner?.username, item.numberPlate, item.km, item.brand], value);

/** Service filter function — shared by the admin Services table and the user's car services. */
export const serviceFilterFn = (item, value) =>
  anyIncludes(
    [item.car?.numberPlate, item.title, item.description, item.price, item.paid, item.status],
    value
  );
