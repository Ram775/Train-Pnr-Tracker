import express from "express";

import { pnrStatusController } from "../controllers/pnr.controller.js";
import { validatePnr } from "../middleware/validate.middleware.js";

const router = express.Router();

router.post(
  "/status",
  validatePnr,
  pnrStatusController
);

export default router;