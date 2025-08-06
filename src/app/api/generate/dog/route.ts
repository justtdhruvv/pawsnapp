import { NextResponse } from 'next/server';
import axios from 'axios';

const DOG_API_URL = process.env.DOG_API_URL || 'https://api.thedogapi.com/v1/images/search';

export async function GET() {
  try {
    // Build API URL with optional API key
    const apiUrl = process.env.DOG_API_KEY 
      ? `${DOG_API_URL}?limit=1&api_key=${process.env.DOG_API_KEY}`
      : `${DOG_API_URL}?limit=1`;
    
    // Get random dog image from Dog API
    const apiResponse = await axios.get(apiUrl, {
      timeout: 10000,
    });
    
    if (apiResponse.data && apiResponse.data.length > 0) {
      const imageUrl = apiResponse.data[0].url;
      
      return NextResponse.json({
        success: true,
        url: imageUrl,
        petType: 'dog',
        timestamp: Date.now()
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'No dog images found from API'
      }, { status: 404 });
    }
  } catch (error) {
    console.error('Dog API Error:', error);
    return NextResponse.json({
      success: false,
      message: 'Failed to fetch dog image. Please try again.'
    }, { status: 500 });
  }
}
