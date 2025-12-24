/* eslint-env node */
/**
 * URL Utility Functions
 * Helper functions for URL generation and manipulation
 */

// Base API URL - adjust according to your environment
export const getApiBaseUrl = () => {
  return process.env.API_BASE_URL || 'http://localhost:5000/api';
};

// Generate full API endpoint URL
export const getApiUrl = (endpoint) => {
  const baseUrl = getApiBaseUrl();
  // Ensure endpoint starts with a slash
  const formattedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${baseUrl}${formattedEndpoint}`;
};

// Generate full URL for uploaded files
export const getUploadUrl = (filePath) => {
  const baseUrl = getApiBaseUrl().replace('/api', '');
  // Ensure filePath starts with a slash
  const formattedPath = filePath.startsWith('/') ? filePath : `/${filePath}`;
  return `${baseUrl}${formattedPath}`;
};

// Validate URL format
export const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch {
    return false;
  }
};

// Extract URL parameters
export const getUrlParams = (url) => {
  try {
    const urlObj = new URL(url);
    const params = {};
    for (const [key, value] of urlObj.searchParams) {
      params[key] = value;
    }
    return params;
  } catch {
    return {};
  }
};

export default {
  getApiBaseUrl,
  getApiUrl,
  getUploadUrl,
  isValidUrl,
  getUrlParams
};