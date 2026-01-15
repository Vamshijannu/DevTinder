const GENDER_OPTIONS = ["Male", "Female", "Others"];
const REQUEST_STATUS = {
  INTERESTED: "interested",
  IGNORED: "ignored",
  ACCEPTED: "accepted",
  REJECTED: "rejected",
};
const ALLOWED_PROFILE_FIELDS = [
  "firstName",
  "lastName",
  "photoUrl",
  "age",
  "gender",
  "skills",
];
const SAFE_USER_FIELDS = "firstName lastName email age gender skills photoUrl";
const MIN_AGE = 18;
const MAX_AGE = 120;
const MIN_FIRST_NAME_LENGTH = 4;
const MAX_FIRST_NAME_LENGTH = 50;
const MIN_LAST_NAME_LENGTH = 1;
const MAX_LAST_NAME_LENGTH = 50;
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

module.exports = {
  GENDER_OPTIONS,
  REQUEST_STATUS,
  ALLOWED_PROFILE_FIELDS,
  SAFE_USER_FIELDS,
  MIN_AGE,
  MAX_AGE,
  MIN_FIRST_NAME_LENGTH,
  MAX_FIRST_NAME_LENGTH,
  MIN_LAST_NAME_LENGTH,
  MAX_LAST_NAME_LENGTH,
  DEFAULT_PAGE,
  DEFAULT_LIMIT,
  MAX_LIMIT,
};
