import userService from "../services/userService.js";
import { createHandler } from "../utils/controllerFactory.js";

// Create user handler
export const createUser = createHandler(userService.createUser, 201);

// Update user handler
export const updateUser = createHandler(userService.updateUser, 200);

// Delete user handler with custom message
export const deleteUser = createHandler(userService.deleteUser, 200, "The User has been removed");

// Get user handler (the service throws 404 when the user does not exist)
export const getUser = createHandler(userService.getUser, 200);

// Get all users handler
export const getUsers = createHandler(userService.getUsers, 200);

// Get users by type handler
export const getUsersByType = createHandler(userService.getUsersByType, 200);
