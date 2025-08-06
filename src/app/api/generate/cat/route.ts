import { NextResponse } from 'next/server';
import axios from 'axios';

const CAT_API_URL = process.env.CAT_API_URL || 'https://api.thecatapi.com/v1/images/search';

interface CatApiImage {
  id: string;
  url: string;
  width: number;
  height: number;
  [key: string]: unknown;
}

export async function GET() {
  try {
    // Build API URL with optional API key
    const apiUrl = process.env.CAT_API_KEY 
      ? `${CAT_API_URL}?limit=1&size=med&api_key=${process.env.CAT_API_KEY}`
      : `${CAT_API_URL}?limit=1&size=med`;
    
    // Get random cat image from Cat API
    const apiResponse: { data: CatApiImage[] } = await axios.get(apiUrl, {
      timeout: 10000,
    });
    
    if (apiResponse.data && apiResponse.data.length > 0) {
      const imageUrl = apiResponse.data[0].url;
      
      return NextResponse.json({
        success: true,
        url: imageUrl,
        petType: 'cat',
        timestamp: Date.now()
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'No cat images found from API'
      }, { status: 404 });
    }
  } catch (error) {
    console.error('Cat API Error:', error);
    return NextResponse.json({
      success: false,
      message: 'Failed to fetch cat image. Please try again.'
    }, { status: 500 });
  }
}
