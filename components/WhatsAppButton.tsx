'use client';

import { motion } from 'motion/react';
import { useState } from 'react';

export default function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false);
  
  const phoneNumber = '17163440607';
  const message = "Hello The Return Celebration (TRC), I would like to learn more about your programs and initiatives.";
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex items-center gap-3">
      {/* Tooltip / Label */}
      <motion.div
        initial={{ opacity: 0, x: 15 }}
        animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 15 }}
        transition={{ duration: 0.2 }}
        className="hidden md:block bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-xl shadow-lg border border-slate-800 pointer-events-none"
      >
        Chat on WhatsApp
      </motion.div>

      {/* Floating Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact The Return Celebration on WhatsApp"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-[0_4px_24px_rgba(37,211,102,0.4)] flex items-center justify-center transition-all cursor-pointer group"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping opacity-75 -z-10 group-hover:hidden" />
        
        <svg 
          className="w-6 h-6 fill-current" 
          viewBox="0 0 24 24" 
          stroke="none"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.968C16.528 1.971 14.076 1.945 11.45 1.945c-5.437 0-9.862 4.371-9.866 9.8.002 2.052.541 4.053 1.564 5.823l-.1.168-1.02 3.73 3.825-.992.174.102z" />
          <path d="M15.93 13.914c-.267-.132-1.582-.772-1.827-.862-.246-.09-.425-.133-.605.132-.18.267-.696.862-.852 1.04-.156.182-.311.2-.578.068-.267-.132-1.127-.411-2.147-1.31-.79-.702-1.324-1.571-1.48-1.833-.156-.266-.017-.411.117-.543.12-.12.267-.311.4-.467.133-.156.178-.266.267-.442.09-.178.045-.333-.023-.467-.067-.132-.605-1.443-.827-1.984-.218-.521-.456-.45-.605-.458-.152-.008-.327-.008-.503-.008-.176 0-.462.066-.703.327-.243.261-.926.897-.926 2.186 0 1.288.948 2.531 1.08 2.709.132.18 1.86 2.81 4.508 3.931.63.267 1.121.426 1.503.546.634.2 1.21.171 1.666.104.508-.075 1.583-.64 1.807-1.261.224-.622.224-1.157.157-1.264-.067-.107-.247-.174-.514-.306z" />
        </svg>
      </motion.a>
    </div>
  );
}
