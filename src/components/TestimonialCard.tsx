import React from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import { Testimonial } from '../types';
import { motion } from 'motion/react';

export const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col gap-4"
    >
      <div className="flex items-center gap-4">
        <img 
          src={testimonial.avatar} 
          alt={testimonial.name} 
          className="w-12 h-12 rounded-full object-cover grayscale opacity-80"
          referrerPolicy="no-referrer"
        />
        <div>
          <h4 className="font-sans font-semibold text-gray-900 text-sm flex items-center gap-1">
            {testimonial.name}
            <ShieldCheck className="w-3 h-3 text-blue-500" />
          </h4>
          <span className="text-xs text-gray-400">{testimonial.date}</span>
        </div>
      </div>
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            className={`w-3 h-3 ${i < testimonial.rating ? "fill-amber-400 text-amber-400" : "text-gray-200"}`} 
          />
        ))}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed italic">
        "{testimonial.comment}"
      </p>
    </motion.div>
  );
};
