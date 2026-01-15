const validator = require("validator");
const {
  MIN_FIRST_NAME_LENGTH,
  MAX_FIRST_NAME_LENGTH,
  MIN_LAST_NAME_LENGTH,
  MAX_LAST_NAME_LENGTH,
  MIN_AGE,
  MAX_AGE,
  GENDER_OPTIONS,
  ALLOWED_PROFILE_FIELDS,
} = require("../constants");

const validateSignUpData = (req) => {
  const { firstName, lastName, email, password } = req?.body || {};
  if (!firstName || firstName.length < MIN_FIRST_NAME_LENGTH || firstName.length > MAX_FIRST_NAME_LENGTH) {
    throw new Error(`firstName must be between ${MIN_FIRST_NAME_LENGTH} and ${MAX_FIRST_NAME_LENGTH} characters`);
  }
  if (!lastName || lastName.length < MIN_LAST_NAME_LENGTH || lastName.length > MAX_LAST_NAME_LENGTH) {
    throw new Error(`lastName must be between ${MIN_LAST_NAME_LENGTH} and ${MAX_LAST_NAME_LENGTH} characters`);
  }
  if (!email || !validator.isEmail(email)) {
    throw new Error("email is invalid");
  }
  if (!password || !validator.isStrongPassword(password, { min: 8 })) {
    throw new Error(
      "password must be at least 8 characters and contain uppercase, lowercase, numbers, and symbols"
    );
  }
};

const validateProfileEdit = (req) => {
  const { photoUrl, age, gender, skills } = req.body;
  const updates = Object.keys(req.body);

  if (!updates.every((field) => ALLOWED_PROFILE_FIELDS.includes(field))) {
    throw new Error("Invalid fields in profile update request");
  }

  if (age !== undefined && (age < MIN_AGE || age > MAX_AGE)) {
    throw new Error(`Age must be between ${MIN_AGE} and ${MAX_AGE}`);
  }

  if (gender !== undefined) {
    const normalizedGender = gender.charAt(0).toUpperCase() + gender.slice(1).toLowerCase();
    const validGenders = [...GENDER_OPTIONS, ...GENDER_OPTIONS.map(g => g.toLowerCase())];
    if (!validGenders.includes(gender) && !validGenders.includes(normalizedGender)) {
      throw new Error(`Invalid gender value. Must be one of: ${GENDER_OPTIONS.join(", ")}`);
    }
  }

  if (skills !== undefined && !Array.isArray(skills)) {
    throw new Error("Skills must be an array");
  }
};

const validateResetPassword = (req) => {
  const { newPassword } = req?.body || {};

  if (!newPassword) {
    throw new Error("New password is required");
  }

  if (!validator.isStrongPassword(newPassword, { min: 8 })) {
    throw new Error(
      "Password must be at least 8 characters and contain uppercase, lowercase, numbers, and symbols"
    );
  }
};

module.exports = {
  validateSignUpData,
  validateProfileEdit,
  validateResetPassword,
};
