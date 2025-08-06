# 🐾 PawSnap - Random Pet Image Generator

A modern **Next.js** application that generates random pet images with custom captions. Create fun memes, social media posts, or just enjoy adorable pet photos with your own text overlays!

## ✨ Features

- 🐱 **Random Cat Images** - Powered by The Cat API
- 🐶 **Random Dog Images** - Powered by The Dog API  
- 📝 **Custom Captions** - Add your own text with real-time preview
- 🎨 **Text Positioning** - Choose top, center, or bottom placement
- ⬇️ **Instant Downloads** - Download images with captions as PNG
- 📱 **Responsive Design** - Works perfectly on all devices
- 🚀 **Modern Tech Stack** - Built with Next.js 15, TypeScript, Tailwind CSS

## 🛠️ Technologies Used

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling  
- **Canvas API** for client-side text rendering
- **Lucide React** for beautiful icons
- **Axios** for API requests

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pawsnap
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy the example environment file
   cp .env.local.example .env.local
   
   # Edit .env.local with your API keys (optional)
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 How to Use

1. **Choose Pet Type** - Select either cats or dogs
2. **Add Caption** - Enter your custom text (up to 100 characters)
3. **Choose Position** - Select where the text should appear
4. **Generate** - Click to get a random pet image
5. **Download** - Save your creation as a PNG file

## 🔧 Configuration

### Environment Variables

```env
# API URLs (defaults provided)
CAT_API_URL=https://api.thecatapi.com/v1/images/search
DOG_API_URL=https://api.thedogapi.com/v1/images/search
MAX_CAPTION_LENGTH=100

# Optional: Add your API keys for higher rate limits
CAT_API_KEY=your_cat_api_key_here
DOG_API_KEY=your_dog_api_key_here
```

### API Keys Setup

To get higher rate limits, you can register for free API keys:

- **Cat API**: [thecatapi.com](https://thecatapi.com)
- **Dog API**: [thedogapi.com](https://thedogapi.com)

## 📱 Features Overview

### 🎨 Text Rendering
- **Client-side Canvas** - No server-side font issues
- **Multiple fonts** - Arial, Helvetica, sans-serif fallbacks
- **Text stroke** - Ensures visibility on any background
- **Responsive sizing** - Font size adapts to image dimensions

### 🔄 Image Processing  
- **Smart filtering** - Selects images with reasonable dimensions
- **CORS handling** - Images load properly via API routes
- **Error handling** - Graceful fallbacks for API failures
- **Loading states** - Smooth user experience

### 📊 Performance
- **Next.js optimization** - Automatic code splitting and optimization
- **Image optimization** - Efficient loading and processing
- **API caching** - Reduced external API calls
- **TypeScript** - Better development experience and fewer bugs

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy to Vercel**
   - Connect your GitHub repository
   - Set environment variables in Vercel dashboard
   - Deploy automatically on every push

### Other Platforms

The app can be deployed on any platform that supports Next.js:
- Netlify
- AWS Amplify  
- Railway
- Render

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [The Cat API](https://thecatapi.com) for providing cat images
- [The Dog API](https://thedogapi.com) for providing dog images
- [Lucide](https://lucide.dev) for beautiful icons
- [Tailwind CSS](https://tailwindcss.com) for styling utilities

## 🐛 Issues & Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Include steps to reproduce any bugs

---

**Made with ❤️ and lots of coffee** ☕

Enjoy creating amazing pet memes with PawSnap! 🎉
