import { createError } from "./error.js";

const DEFAULT_LIMIT = 50;
const MAX_LIMIT = 500;

export const getPaginationParams = (req) => ({
  limit: Math.min(parseInt(req.query.limit) || DEFAULT_LIMIT, MAX_LIMIT),
  page: Math.max(parseInt(req.query.page) || 1, 1),
});

export const pickAllowed = (body, allowedFields) =>
  Object.fromEntries(Object.entries(body).filter(([k]) => allowedFields.includes(k)));

/**
 * Runs a paginated `find` and a `countDocuments` for the same filter.
 * @param {import("mongoose").Model} Model
 * @param {import("express").Request} req - Reads `limit` / `page` from the query string
 * @param {{ filter?: object, select?: string, populate?: string|object|Array<string|object>, sort?: object }} opts
 *   `populate` accepts anything `Query#populate` accepts, or an array of those.
 * @returns {Promise<{ data: Array, total: number, page: number, limit: number }>}
 */
export const paginate = async (Model, req, { filter = {}, select, populate, sort } = {}) => {
  const { limit, page } = getPaginationParams(req);
  const query = Model.find(filter);
  if (select) query.select(select);
  if (populate) [].concat(populate).forEach((p) => query.populate(p));
  if (sort) query.sort(sort);
  const [data, total] = await Promise.all([
    query.skip((page - 1) * limit).limit(limit),
    Model.countDocuments(filter),
  ]);
  return { data, total, page, limit };
};

/**
 * Validates the populate param, then returns a paginated query result.
 * @param {import("mongoose").Model} Model
 * @param {import("express").Request} req
 * @param {string[]} allowedFields - Accepted populate values
 * @param {{ baseQuery?: object, selectFields?: string, populateSelect?: string }} opts
 */
export const getPaginatedWithPopulate = async (
  Model,
  req,
  allowedFields,
  { baseQuery = {}, selectFields = "", populateSelect = "" } = {}
) => {
  const type = req.query.populate;
  if (!allowedFields.includes(type))
    throw createError(400, `Invalid populate field. Allowed: ${allowedFields.join(", ")}`);
  return paginate(Model, req, {
    filter: baseQuery,
    select: selectFields,
    populate: populateSelect ? { path: type, select: populateSelect } : type,
  });
};
