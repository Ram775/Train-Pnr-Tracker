export const validatePnr = (req, res, next) => {
  const { pnr } = req.body;

  if (!pnr) {
    return res.status(400).json({
      success: false,
      message: "PNR number is required",
    });
  }

  const cleanPnr = String(pnr).trim();

  if (!/^\d{10}$/.test(cleanPnr)) {
    return res.status(400).json({
      success: false,
      message: "PNR must be exactly 10 digits",
    });
  }

  req.body.pnr = cleanPnr;

  next();
};