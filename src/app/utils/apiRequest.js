import axios from 'axios';

/**
 * Universal API request function
 * @param {string} endpoint - Relative path (e.g. /users, /auth/login)
 * @param {object} options - Request options (method, data, headers, token, etc.)
 * @returns {Promise<any>}
 */
export const apiRequest = async (endpoint, options = {}) => {
  const {
    method = 'GET',
    data = null,
    token = null,
    apiKey = null,
    headers = {},
    params = {},
  } = options;

  // Ensure base URL exists
  const baseURL = process.env.NEXT_PUBLIC_API_URL;
  if (!baseURL) {
    throw new Error('Missing NEXT_PUBLIC_API_URL in .env.local');
  }

  const url = `${baseURL}${endpoint}`;

  try {
    const response = await axios({
      url,
      method,
      data,
      params,
      headers: {
        ...headers,
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(apiKey && { 'x-api-key': apiKey }),
      },
    });

    return response.data;
  } catch (error) {
    console.error('API error:', error);
    throw error.response?.data || error.message;
  }
};
