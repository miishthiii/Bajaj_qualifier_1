// all the keys we accept
const KEY_MAP = {
  fibonacci: "fibonacci",
  prime: "prime",
  lcm: "lcm",
  hcf: "hcf",
  ai: "AI",
};

function validateRequest(body) {
  // make sure body is a proper object
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { valid: false, error: "Request body must be a JSON object" };
  }

  // try to find a valid key (handles uppercase/lowercase)
  let matchedKey = null;
  let rawValue = null;

  for (let bodyKey of Object.keys(body)) {
    let lower = bodyKey.trim().toLowerCase();
    if (KEY_MAP[lower]) {
      if (matchedKey) {
        return { valid: false, error: "Request must contain exactly one key" };
      }
      matchedKey = KEY_MAP[lower];
      rawValue = body[bodyKey];
    }
  }

  if (!matchedKey) {
    return { valid: false, error: "Request must contain one of: fibonacci, prime, lcm, hcf, AI" };
  }

  let key = matchedKey;
  let value = rawValue;

  // check if value is correct type for each key
  if (key === "fibonacci") {
    if (typeof value === "string") value = Number(value);
    if (typeof value !== "number" || !Number.isInteger(value) || isNaN(value)) {
      return { valid: false, error: "fibonacci value must be an integer" };
    }
    if (value < 0) {
      return { valid: false, error: "fibonacci value must be non-negative" };
    }
  } else if (key === "AI") {
    if (typeof value !== "string" || value.trim().length === 0) {
      return { valid: false, error: "AI value must be a non-empty string" };
    }
    value = value.trim();
  } else {
    // prime, lcm, hcf need an array of integers
    if (!Array.isArray(value) || value.length === 0) {
      return { valid: false, error: key + " value must be a non-empty array of integers" };
    }
    value = value.map((v) => (typeof v === "string" ? Number(v) : v));
    if (!value.every((v) => typeof v === "number" && Number.isInteger(v) && !isNaN(v))) {
      return { valid: false, error: key + " array must contain only integers" };
    }
  }

  return { valid: true, key, value };
}

module.exports = { validateRequest };
