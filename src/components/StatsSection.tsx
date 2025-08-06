'use client';

import { Activity, Image, Heart } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    {
      icon: Activity,
      number: "2",
      label: "APIs Integrated",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: Image,
      number: "100%",
      label: "Random Images",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: Heart,
      number: "Free",
      label: "To Use",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stats-card bg-white rounded-2xl p-8 text-center shadow-lg"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 ${stat.bgColor} rounded-full mb-6`}>
                <stat.icon size={32} className={stat.color} />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {stat.number}
              </div>
              <div className="text-lg text-gray-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
