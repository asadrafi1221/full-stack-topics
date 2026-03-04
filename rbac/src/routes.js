import { Router } from "express";
import { sendResponse } from "./functions.js";
import { checkRole } from "./middleware.js";

const router = Router();

router.post("/create-post", checkRole("admin"), (req, res) => {
  sendResponse(res, "post-created", 201, {
    data: "asad",
  });
});

export default router;
