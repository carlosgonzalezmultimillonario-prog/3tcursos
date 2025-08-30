'use client';

import Image from 'next/image';
import { testimonials } from '@/data/testimonials';

const StarRating = () => (
  <div className="flex gap-0.5 text-yellow-400 mt-1">
    {[...Array(5)].map((_, i) => (
      <svg
        key={i}
        className="w-4 h-4"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Encabezado */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Testimonios
          </h2>
          <div className="flex justify-center items-center gap-2 text-lg">
            <span className="text-gray-600">Calificación promedio</span>
            <StarRating />
          </div>
        </div>

        {/* Grid de Testimonios */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-gray-50 rounded-xl p-8 border border-gray-100 hover:border-[#00B4D8] hover:shadow-lg transition-all"
            >
              <div className="flex flex-col items-start space-y-6">
                <div className="flex items-start">
                  <div className="text-3xl text-[#00B4D8]">❝</div>
                </div>
                
                <p className="text-gray-600 leading-relaxed">
                  {testimonial.content}
                </p>

                <div className="flex items-center gap-4 mt-6">
                  <div className="w-12 h-12 rounded-full bg-[#1E3A8A] flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">{testimonial.name}</h4>
                    <StarRating />
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-200 w-full">
                  <span className="text-sm text-gray-500">
                    {testimonial.role} • {testimonial.course}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}