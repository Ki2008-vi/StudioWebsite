/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, ChangeEvent, FormEvent } from 'react';
import { RouteState } from '../../../types';
import { motion } from 'motion/react';

interface ContactViewProps {
  setRoute: (route: RouteState) => void;
}

export default function ContactView({ setRoute }: ContactViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <div className="w-full min-h-screen bg-[#0F0F0F] text-white font-sans px-5 md:px-8 lg:px-12 pt-24 sm:pt-28 md:pt-36 lg:pt-40 pb-20 sm:pb-24">
      <div className="max-w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8">
        
        {/* Left Column: Headings */}
        <div className="flex flex-col gap-4 pr-0 lg:pr-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-bold text-[clamp(44px,10vw,80px)] tracking-tighter leading-none m-0"
          >
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-normal text-[15px] text-white/60 max-w-sm leading-relaxed"
          >
            Whether you have a fully formed idea or just a feeling of what you want to create, we'd love to hear from you.
          </motion.p>
        </div>

        {/* Right Column: Info & Form */}
        <div className="flex flex-col w-full xl:max-w-3xl">
          
          {/* Contact Info Header */}
          <div className="flex flex-col gap-2 pb-8 border-b border-white/10 w-full">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 w-full">
              <span className="font-medium text-[14px] text-white tracking-wide">
                HELLO@ROLEN.STUDIO
              </span>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] uppercase tracking-wider text-white">
                <a href="#" className="hover:text-white/70 transition-colors">TWITTER/X</a>
                <a href="#" className="hover:text-white/70 transition-colors">INSTAGRAM</a>
                <a href="#" className="hover:text-white/70 transition-colors">YOUTUBE</a>
                <a href="#" className="hover:text-white/70 transition-colors">TIKTOK</a>
              </div>
            </div>
            <span className="font-medium text-[14px] text-white tracking-wide">
              (123) 456-7890
            </span>
          </div>

          {/* Form Workspace */}
          <div className="flex flex-col pt-12 gap-8 w-full">
            <h2 className="font-medium text-[20px] text-white tracking-tight m-0">
              Get in touch
            </h2>

            <form onSubmit={handleFormSubmit} className="flex flex-col w-full">
              <input
                required
                type="text"
                name="name"
                placeholder="Name*"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full bg-transparent border-0 border-b border-white/10 py-5 text-[15px] text-white outline-none placeholder:text-white/40 focus:border-white/30 transition-colors rounded-none"
              />
              <input
                required
                type="email"
                name="email"
                placeholder="Email*"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full bg-transparent border-0 border-b border-white/10 py-5 text-[15px] text-white outline-none placeholder:text-white/40 focus:border-white/30 transition-colors rounded-none"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone number"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full bg-transparent border-0 border-b border-white/10 py-5 text-[15px] text-white outline-none placeholder:text-white/40 focus:border-white/30 transition-colors rounded-none"
              />
              <textarea
                required
                rows={4}
                name="message"
                placeholder="Your Message..."
                value={formData.message}
                onChange={handleInputChange}
                className="w-full bg-transparent border-0 border-b border-white/10 py-5 text-[15px] text-white outline-none placeholder:text-white/40 focus:border-white/30 transition-colors resize-y rounded-none"
              />

              <div className="pt-8">
                <button
                  type="submit"
                  className="bg-transparent border-0 p-0 font-medium text-[13px] text-white tracking-wide uppercase hover:text-white/70 transition-colors cursor-pointer"
                >
                  SEND MESSAGE
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}