import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function About() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About PawSnap</h1>
            <p className="text-xl text-gray-600">Learn more about this project and the technology behind it</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">About This Project</h2>
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="mb-4">
                PawSnap is a modern web development project that demonstrates Next.js, TypeScript, and API integration. 
                This application allows users to generate random pet images and add custom captions to create fun, 
                shareable content.
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">Key Features</h3>
              <ul className="list-disc list-inside mb-6 space-y-2">
                <li>Random pet image generation using external APIs</li>
                <li>Custom text caption overlay functionality</li>
                <li>Canvas-based image processing and download</li>
                <li>Responsive design with modern UI/UX</li>
                <li>Next.js App Router with TypeScript</li>
                <li>CORS-handled image proxy for seamless loading</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">Technology Stack</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-blue-50 p-3 rounded-lg text-center">
                  <div className="font-semibold text-blue-600">Framework</div>
                  <div className="text-sm text-gray-600">Next.js 15</div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg text-center">
                  <div className="font-semibold text-green-600">Language</div>
                  <div className="text-sm text-gray-600">TypeScript</div>
                </div>
                <div className="bg-purple-50 p-3 rounded-lg text-center">
                  <div className="font-semibold text-purple-600">Styling</div>
                  <div className="text-sm text-gray-600">Tailwind CSS</div>
                </div>
                <div className="bg-orange-50 p-3 rounded-lg text-center">
                  <div className="font-semibold text-orange-600">APIs</div>
                  <div className="text-sm text-gray-600">Cat API, Dog API</div>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">Technical Highlights</h3>
              <p className="mb-4">
                This project showcases modern web development practices including:
              </p>
              <ul className="list-disc list-inside mb-6 space-y-2">
                <li>Next.js App Router for server and client-side rendering</li>
                <li>TypeScript for type-safe development</li>
                <li>RESTful API integration with error handling</li>
                <li>Canvas API for client-side image processing</li>
                <li>CORS proxy implementation for external image loading</li>
                <li>Modern CSS with Tailwind and custom animations</li>
                <li>Responsive design with mobile-first approach</li>
                <li>Component-based architecture</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">Migration Journey</h3>
              <p className="mb-4">
                PawSnap was originally built with Node.js, Express, and EJS templating. This version represents a complete 
                migration to Next.js with significant improvements:
              </p>
              <ul className="list-disc list-inside mb-6 space-y-2">
                <li>Enhanced performance with Next.js optimizations</li>
                <li>Better developer experience with TypeScript</li>
                <li>Improved image handling with Canvas API</li>
                <li>Modern component architecture</li>
                <li>Better SEO and accessibility features</li>
              </ul>
            </div>
          </div>

          <div className="gradient-primary rounded-2xl p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">Want to see the code?</h2>
            <p className="mb-6">This project is open source and available on GitHub for learning and collaboration.</p>
            <a 
              href={process.env.NEXT_PUBLIC_GITHUB_URL || 'https://github.com/pawsnap/pawsnap'}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 inline-block"
            >
              View on GitHub
            </a>
          </div>
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
