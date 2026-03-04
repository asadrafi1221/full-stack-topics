import { currentUser } from "./constant.js";
import { sendResponse } from "./functions.js";

export const checkRole = (requiredRole) => {
  return (req, res, next) => {
    const { role: userRole } = currentUser;

    if (userRole !== requiredRole) {
      return sendResponse(res, "not-allowed", 433);
    }

    next();
  };
};
