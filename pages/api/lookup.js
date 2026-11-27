// File: pages/api/lookup.js
import axios from 'axios';

// API Handler for number lookup
export default async function handler(req, res) {
  // Only accept POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { phone } = req.body;

  // Validate phone number input
  if (!phone) {
    return res.status(400).json({ error: 'Phone number is required' });
  }

  // API Key from environment variable
  const API_KEY = process.env.NUMVERIFY_API_KEY;

  try {
    // Call external API to get number info
    const response = await axios.post(
      'https://api.numverify.com/v1/phone',
      { number: phone },
      {
        headers: {
          'Content-Type': 'application/json',
          'apikey': API_KEY,
        },
      }
    );

    // Return success response
    res.status(200).json(response.data);
  } catch (error) {
    // Handle errors and return message
    console.error('API Error:', error.message);
    res.status(500).json({ 
      error: 'Failed to fetch number info', 
      details: error.message 
    });
  }
}
