import { body, validationResult } from "express-validator";

// Register validation rules
export const validateRegister = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required"),

  body("email")
    .isEmail()
    .withMessage("Valid email is required"),

  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),

  body("preferences.theme")
    .optional()
    .isIn(["dark", "light"])
    .withMessage("Theme must be dark or light"),

  body("preferences.notifications")
    .optional()
    .isBoolean()
    .withMessage("Notifications must be true or false"),

  // Final middleware to check errors
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }
    next();
  },
];
