
import React, { useState, FormEvent } from 'react';

const ContactModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate an API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus('success');
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300 animate-fadeInUp"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div 
        className="relative bg-slate-800/80 border border-slate-700 rounded-xl shadow-2xl shadow-black/50 w-full max-w-lg m-auto p-8"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors" aria-label="Close modal">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
        </button>
        
        {status === 'success' ? (
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Cảm ơn bạn!</h3>
            <p className="text-gray-300">Chúng tôi đã nhận được yêu cầu của bạn và sẽ liên hệ lại trong thời gian sớm nhất.</p>
             <button
              onClick={onClose}
              className="mt-6 py-3 px-8 text-sm tracking-widest font-bold transition-all duration-300 rounded-full bg-sky-500 hover:bg-sky-400 text-white shadow-lg"
            >
              ĐÓNG
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-white mb-2">Liên hệ với chúng tôi</h2>
            <p className="text-gray-400 mb-6">Hãy để lại thông tin, chúng tôi sẽ sớm liên hệ với bạn.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Tên của bạn</label>
                <input type="text" id="name" name="name" required className="w-full bg-slate-900/50 border border-slate-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                <input type="email" id="email" name="email" required className="w-full bg-slate-900/50 border border-slate-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all" />
              </div>
               <div>
                <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-1">Công ty (Tùy chọn)</label>
                <input type="text" id="company" name="company" className="w-full bg-slate-900/50 border border-slate-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Nội dung</label>
                <textarea id="message" name="message" rows={4} required className="w-full bg-slate-900/50 border border-slate-600 rounded-md py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition-all"></textarea>
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-3 px-6 text-sm tracking-widest font-bold transition-all duration-300 rounded-full bg-sky-500 hover:bg-sky-400 text-white disabled:bg-sky-800 disabled:cursor-not-allowed shadow-lg"
              >
                {status === 'sending' ? 'Đang gửi...' : 'Gửi Yêu Cầu'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ContactModal;
