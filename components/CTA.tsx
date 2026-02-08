
import React from 'react';

const CTA: React.FC<{ onOpenModal: () => void }> = ({ onOpenModal }) => {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:p-8 text-center relative z-10">
        <h2 className="font-black text-4xl md:text-6xl text-white">
          Bạn có ý tưởng cho một dự án?
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
          Hãy cùng hợp tác và biến tầm nhìn của bạn thành hiện thực. Chúng tôi sẵn sàng vượt qua các giới hạn sáng tạo và cùng nhau tạo ra một điều phi thường.
        </p>
        <button
          onClick={onOpenModal}
          className="group inline-flex items-center mt-10 py-4 px-10 text-base tracking-widest text-white font-bold bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 transition-all duration-300 transform hover:-translate-y-1 rounded-full shadow-lg shadow-sky-800/30 hover:shadow-xl hover:shadow-sky-600/40"
        >
          <span>LIÊN HỆ</span>
        </button>
      </div>
    </section>
  );
};

export default CTA;
