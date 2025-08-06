'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Download, RefreshCw, Sparkles, Loader2, Dog, Cat } from 'lucide-react';
import axios from 'axios';
import { PetImage, PetType } from '@/types';

export default function PawSnapGenerator() {
  const [petType, setPetType] = useState<PetType>('dog');
  const [caption, setCaption] = useState('');
  const [currentImage, setCurrentImage] = useState<PetImage | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateImage = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await axios.get(`/api/generate/${petType}`);
      const data = response.data;
      
      if (data.success) {
        const imageData: PetImage = {
          url: data.url,
          petType: data.petType
        };
        setCurrentImage(imageData);
      } else {
        setError(data.message || 'Failed to generate image');
      }
    } catch (err) {
      console.error('Error generating image:', err);
      setError('Failed to generate image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const drawImageWithCaption = useCallback(async () => {
    if (!currentImage || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    
    img.onload = () => {
      // Set canvas size to match image
      canvas.width = img.width;
      canvas.height = img.height;

      // Draw the image
      ctx.drawImage(img, 0, 0);

      // Draw caption if provided
      if (caption.trim()) {
        const fontSize = Math.max(24, img.width / 20);
        ctx.font = `bold ${fontSize}px Inter, Arial, sans-serif`;
        ctx.fillStyle = 'white';
        ctx.strokeStyle = 'black';
        ctx.lineWidth = fontSize / 12;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';

        const x = canvas.width / 2;
        const y = canvas.height - 20;

        // Add text stroke for better visibility
        ctx.strokeText(caption, x, y);
        ctx.fillText(caption, x, y);
      }
    };

    img.onerror = (error) => {
      console.error('Image failed to load:', error);
      setError('Failed to load the pet image. Please try again.');
    };

    // Use proxy to avoid CORS issues
    const proxyUrl = `/api/proxy-image?url=${encodeURIComponent(currentImage.url)}`;
    img.src = proxyUrl;
  }, [currentImage, caption]);

  useEffect(() => {
    if (currentImage) {
      drawImageWithCaption();
    }
  }, [currentImage, caption, drawImageWithCaption]);

  const downloadImage = () => {
    if (!canvasRef.current) return;

    canvasRef.current.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `pawsnap-${petType}-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
    });
  };

  return (
    <section id="generator" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Generate Your <span className="gradient-text">Perfect Pet</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose your favorite pet type, add a custom caption, and create amazing images instantly!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Generator Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <div className="space-y-6">
              {/* Pet Type Selection */}
              <div>
                <label className="block text-lg font-semibold text-gray-900 mb-4">
                  Choose Pet Type
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setPetType('dog')}
                    className={`pet-type-btn p-4 rounded-xl border-2 flex items-center justify-center space-x-3 font-medium transition-all duration-300 ${
                      petType === 'dog'
                        ? 'active'
                        : 'border-gray-200 text-gray-700 bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    <Dog size={24} />
                    <span>Dogs</span>
                  </button>
                  <button
                    onClick={() => setPetType('cat')}
                    className={`pet-type-btn p-4 rounded-xl border-2 flex items-center justify-center space-x-3 font-medium transition-all duration-300 ${
                      petType === 'cat'
                        ? 'active'
                        : 'border-gray-200 text-gray-700 bg-gray-50 hover:border-gray-300'
                    }`}
                  >
                    <Cat size={24} />
                    <span>Cats</span>
                  </button>
                </div>
              </div>

              {/* Caption Input */}
              <div>
                <label htmlFor="caption" className="block text-lg font-semibold text-gray-900 mb-4">
                  Add Caption (Optional)
                </label>
                <input
                  id="caption"
                  type="text"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="Enter your funny caption here..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
                  maxLength={100}
                />
                <p className="mt-2 text-sm text-gray-500">
                  {caption.length}/100 characters
                </p>
              </div>

              {/* Generate Button */}
              <button
                onClick={generateImage}
                disabled={isLoading}
                className="uiverse-btn w-full text-lg py-4 flex items-center justify-center space-x-3"
              >
                {isLoading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={20} />
                    <span>Generate {petType === 'dog' ? 'Dog' : 'Cat'}</span>
                  </>
                )}
              </button>

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                  <p className="text-red-600 text-center">{error}</p>
                </div>
              )}
            </div>
          </div>

          {/* Preview Section */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Preview
            </h3>
            
            <div className="relative">
              {!currentImage ? (
                <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🐾</div>
                    <p className="text-gray-500 text-lg">
                      Click generate to see your pet image here!
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Canvas for the final image with caption */}
                  <canvas
                    ref={canvasRef}
                    className="w-full h-auto rounded-xl shadow-md"
                    style={{ maxHeight: '400px', objectFit: 'contain' }}
                  />
                  
                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={downloadImage}
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
                    >
                      <Download size={20} />
                      <span>Download</span>
                    </button>
                    <button
                      onClick={generateImage}
                      disabled={isLoading}
                      className="flex-1 bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-xl font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
                    >
                      <RefreshCw size={20} />
                      <span>New Image</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
