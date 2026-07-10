import ApiResponse from "../utils/apiResponse.js";

export const healthCheck = (req, res) => {
  res.status(200).json(
    new ApiResponse(200, true, "LifeTwin AI API is running smoothly!", {
      version: "v1",
      environment: process.env.NODE_ENV,
      timestamp: new Date().toISOString(),
    }),
  );
};
