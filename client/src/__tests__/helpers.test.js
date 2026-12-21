import { describe, it, expect, vi } from "vitest";
import { unwrapList } from "../api/listUtils.js";
import { createLoader } from "../stores/storeUtils.js";
import { createActionHandler } from "../utils/handlerUtils.js";
import { makeChangeHandler, pickFields } from "../utils/formUtils.js";
import { carFilterFn, serviceFilterFn } from "../utils/filterUtils.js";
import {
  getVisibleCards,
  calculateNumberOfPages,
} from "../components/landing/reviews/utils/reviewsUtils.js";
import {
  assertValidUserForm,
  findDuplicates,
  isValidUserName,
} from "../pages/users/utils/userValidation.js";

describe("unwrapList", () => {
  it("returns plain arrays as-is", () => {
    expect(unwrapList([1, 2])).toEqual([1, 2]);
  });

  it("unwraps paginated { data, total } payloads", () => {
    expect(unwrapList({ data: [{ _id: "a" }], total: 1 })).toEqual([{ _id: "a" }]);
  });

  it("falls back to an empty array", () => {
    expect(unwrapList(undefined)).toEqual([]);
    expect(unwrapList({})).toEqual([]);
  });
});

describe("createLoader", () => {
  it("stores the result under the key and clears loading/error", async () => {
    const set = vi.fn();
    const result = await createLoader(set)(async (id) => [id], "items")("x");
    expect(result).toEqual(["x"]);
    expect(set).toHaveBeenNthCalledWith(1, { isLoading: true });
    expect(set).toHaveBeenLastCalledWith({
      items: ["x"],
      isLoading: false,
      isError: false,
      message: "",
    });
  });

  it("records the server's error message", async () => {
    const set = vi.fn();
    const err = Object.assign(new Error("boom"), { response: { data: { message: "Nope" } } });
    await createLoader(set)(() => Promise.reject(err), "items")();
    expect(set).toHaveBeenLastCalledWith({ isLoading: false, isError: true, message: "Nope" });
  });
});

describe("createActionHandler", () => {
  const items = [{ _id: "1" }, { _id: "2" }];
  const event = (name, value) => ({ preventDefault: vi.fn(), target: { name, value } });

  it("selects the clicked item and calls the mapped toggle", () => {
    const toggles = { toggleEdit: vi.fn(), toggleManage: vi.fn() };
    const setSelected = vi.fn();
    createActionHandler({ edit: "toggleEdit" }, "toggleManage")(
      event("edit", "2"),
      items,
      setSelected,
      toggles
    );
    expect(setSelected).toHaveBeenCalledWith({ _id: "2" });
    expect(toggles.toggleEdit).toHaveBeenCalled();
    expect(toggles.toggleManage).not.toHaveBeenCalled();
  });

  it("falls back to the default toggle for unknown names", () => {
    const toggles = { toggleManage: vi.fn() };
    createActionHandler({}, "toggleManage")(event("", "1"), items, vi.fn(), toggles);
    expect(toggles.toggleManage).toHaveBeenCalled();
  });
});

describe("form utils", () => {
  it("makeChangeHandler merges text and checkbox values", () => {
    let state = { a: "1" };
    const setState = (updater) => (state = updater(state));
    const onChange = makeChangeHandler(setState);
    onChange({ target: { name: "b", value: "2", type: "text" } });
    onChange({ target: { name: "paid", value: "on", checked: true, type: "checkbox" } });
    expect(state).toEqual({ a: "1", b: "2", paid: true });
  });

  it("pickFields keeps only the requested, defined keys", () => {
    expect(pickFields({ a: 1, b: undefined, c: 3 }, ["a", "b"])).toEqual({ a: 1 });
  });
});

describe("filter functions", () => {
  it("carFilterFn matches owner, plate, km and brand", () => {
    const car = { owner: { username: "dana" }, numberPlate: "12-345-67", km: 1500, brand: "Kia" };
    expect(carFilterFn(car, "dan")).toBe(true);
    expect(carFilterFn(car, "150")).toBe(true);
    expect(carFilterFn(car, "zzz")).toBe(false);
  });

  it("serviceFilterFn tolerates missing fields", () => {
    expect(serviceFilterFn({ title: "Oil" }, "Oil")).toBe(true);
    expect(serviceFilterFn({}, "x")).toBe(false);
  });
});

describe("user validation", () => {
  const users = [{ _id: "1", username: "dana", email: "d@x.com", phone: "050-123-4567" }];

  it("findDuplicates flags values used by another user", () => {
    expect(findDuplicates(users, { username: "dana", phone: "0501234567" })).toEqual({
      isExistUser: true,
      isExistEmail: false,
      isExistPhone: true,
    });
  });

  it("findDuplicates ignores the user being edited", () => {
    const dup = findDuplicates(users, { username: "dana" }, "1");
    expect(dup.isExistUser).toBe(false);
  });

  it("edit validation does not require a password", () => {
    const form = { email: "a@b.com", phone: "050-123-4567" };
    expect(isValidUserName(form)).toBe(false);
    expect(isValidUserName(form, { requirePassword: false })).toBe(true);
  });

  it("assertValidUserForm throws on duplicates", () => {
    const form = { email: "a@b.com", phone: "050-123-4567", password: "Passw0rd" };
    const none = { isExistEmail: false, isExistPhone: false, isExistUser: false };
    expect(() => assertValidUserForm(form, none)).not.toThrow();
    expect(() => assertValidUserForm(form, { ...none, isExistUser: true })).toThrow();
  });
});

describe("reviews carousel utils", () => {
  it("slices the visible page of cards", () => {
    expect(getVisibleCards([1, 2, 3, 4, 5], 3, 3, 5)).toEqual([4, 5]);
  });

  it("counts pages", () => {
    expect(calculateNumberOfPages(5, 2)).toBe(3);
    expect(calculateNumberOfPages(0, 2)).toBe(0);
  });
});
