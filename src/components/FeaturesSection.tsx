'use client';

import { Zap, Download, Smartphone } from 'lucide-react';

export default function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Generate pet images instantly with our optimized API integration. No waiting, just instant results!"
    },
    {
      icon: Download,
      title: "Easy Download",
      description: "Download your generated images in high quality with a single click. Perfect for sharing anywhere!"
    },
    {
      icon: Smartphone,
      title: "Mobile Friendly",
      description: "Works seamlessly on all devices. Generate and share cute pet images on the go!"
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Use <span className="gradient-text">PawSnap</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the features that make PawSnap the perfect tool for generating adorable pet images
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="feature-card bg-white rounded-2xl p-8 text-center shadow-lg"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 gradient-primary rounded-full mb-6">
                <feature.icon size={32} className="text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
