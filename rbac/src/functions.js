import { currentUser } from "./constant.js";

const allowedStatus = {
  200: "OK",
  201: "Created",
  400: "Bad Request",
  401: "Unauthorized",
  403: "Forbidden",
  404: "Not Found",
  409: "Conflict",
  500: "Internal Server Error",
};

export const sendResponse = (res, message, status, data) => {
  const isValidStatus = allowedStatus[status];
  if (!isValidStatus) {
    return res.status(500).json({
      message:
        "Status must be one of the following: " +
        Object.keys(allowedStatus).join(", "),
    });
  }
  return res.status(status || 200).json({
    message: message ?? "no-message-given",
    information: {
      statusCode: isValidStatus,
      role: currentUser?.role,
      ...(data && { data }),
    },
  });
};
