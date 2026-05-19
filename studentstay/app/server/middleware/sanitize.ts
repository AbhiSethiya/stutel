import xss from 'xss';

/**
 * Recursively sanitize all string values in an object to prevent XSS attacks.
 * Strips HTML tags and dangerous attributes from user input.
 */
export function sanitize(input: any): any {
  if (typeof input === 'string') {
    return xss(input);
  }
  if (Array.isArray(input)) {
    return input.map(sanitize);
  }
  if (input !== null && typeof input === 'object') {
    const cleaned: Record<string, any> = {};
    for (const key of Object.keys(input)) {
      cleaned[key] = sanitize(input[key]);
    }
    return cleaned;
  }
  return input;
}
