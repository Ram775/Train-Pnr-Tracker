import { getPnrStatus } from "../services/pnr.service.js";

export const pnrStatusController = async (req, res, next) => {
  try {
    const { pnr } = req.body;

    const data = await getPnrStatus(pnr);

    return res.status(200).json({
      success: true,
      message: "PNR status fetched successfully",
      data,
    });
  } catch (error) {
    next(error);
  }
};