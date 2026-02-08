
import React from 'react';

const pricingPackages = [
  {
    title: 'Video Cơ Bản',
    subtitle: 'Không lời / Voiceover',
    price: 'Từ 2.000.000',
    priceSuffix: 'VNĐ',
    description: 'Lý tưởng cho các video sản phẩm, giới thiệu nhanh hoặc nội dung mạng xã hội không yêu cầu lời thoại phức tạp.',
    features: [
      'Độ dài: 30s - 1 phút',
      'Chi phí AI: Từ 250.000 VNĐ',
      'Hoàn thành: trong 1 ngày làm việc',
    ],
    isFeatured: false,
  },
  {
    title: 'Video Lời Thoại',
    subtitle: 'Đơn giản',
    price: 'Từ 2.500.000',
    priceSuffix: 'VNĐ',
    description: 'Phù hợp cho các video giải thích, phỏng vấn ngắn hoặc quảng cáo cần truyền tải thông điệp rõ ràng qua giọng nói.',
    features: [
      'Độ dài: 30s - 1 phút',
      'Chi phí AI: Từ 500.000 VNĐ',
      'Hoàn thành: trong 1 ngày làm việc',
    ],
    isFeatured: false,
  },
  {
    title: 'Video TVC',
    subtitle: 'Storytelling',
    price: 'Từ 30.000.000',
    priceSuffix: 'VNĐ',
    description: 'Xây dựng câu chuyện thương hiệu hấp dẫn, tạo kết nối cảm xúc mạnh mẽ với khán giả qua kịch bản chuyên nghiệp.',
    features: [
      'Độ dài: 60s - 90s',
      'Chi phí AI: Tùy theo kịch bản',
      'Hoàn thành: 3 - 5 ngày',
      'Kịch bản & ý tưởng chuyên sâu',
    ],
    isFeatured: true,
  },
   {
    title: 'Video TVC',
    subtitle: 'VFX & Hiệu Ứng',
    price: 'Từ 60.000.000',
    priceSuffix: 'VNĐ',
    description: 'Tạo ra những thước phim ấn tượng với hiệu ứng hình ảnh đỉnh cao, phù hợp cho các sản phẩm công nghệ, game, phim ảnh.',
    features: [
      'Chi phí AI: Theo từng shot VFX',
      'Hoàn thành: 7 - 10 ngày',
      'Kỹ xảo hình ảnh chuyên nghiệp',
      'Hậu kỳ & chỉnh màu cao cấp',
    ],
    isFeatured: false,
  },
    {
    title: 'TVC Cao Cấp',
    subtitle: 'Storytelling & VFX',
    price: 'Từ 90.000.000',
    priceSuffix: 'VNĐ',
    description: 'Gói sản xuất toàn diện nhất, kết hợp giữa kịch bản sâu sắc và kỹ xảo điện ảnh để tạo ra một tác phẩm đỉnh cao.',
    features: [
      'Gói toàn diện nhất',
      'Hoàn thành: 7 - 10+ ngày',
      'Sử dụng công nghệ Mocap',
      'Sản xuất ở cấp độ điện ảnh',
    ],
    isFeatured: false,
  },
];

const CheckIcon = () => (
    <svg className="w-5 h-5 text-sky-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
);


const PricingCard: React.FC<{ plan: typeof pricingPackages[0], onContactClick: () => void, className?: string }> = ({ plan, onContactClick, className = '' }) => {
    const cardClasses = `
      flex flex-col h-full rounded-xl p-8 transition-all duration-300 transform hover:-translate-y-2 relative
      ${plan.isFeatured 
        ? 'bg-slate-700/60 backdrop-blur-md border-2 border-sky-500 shadow-2xl shadow-sky-900/40' 
        : 'bg-slate-800/50 backdrop-blur-md border border-slate-700/50 shadow-lg shadow-black/30 hover:border-slate-600'}
    `;

    return (
        <div className={`${cardClasses} ${className}`}>
            {plan.isFeatured && (
                <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                    <span className="bg-sky-500 text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">Phổ biến</span>
                </div>
            )}
            <div className="text-center">
                <p className="font-bold text-lg text-white">{plan.title}</p>
                <p className="text-sm text-gray-400">{plan.subtitle}</p>
                <div className="mt-4">
                    <span className="text-5xl font-black text-white">{plan.price}</span>
                    <span className="text-lg font-medium text-gray-400 ml-1">{plan.priceSuffix}</span>
                </div>
            </div>
            <p className="text-center text-gray-300 mt-4 text-sm min-h-[5rem]">{plan.description}</p>
            <ul className="space-y-3 mt-8 flex-grow">
                {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-gray-300">
                        <CheckIcon />
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
             <button
                onClick={onContactClick}
                className={`w-full mt-8 py-3 px-6 text-sm tracking-widest font-bold transition-all duration-300 rounded-full shadow-lg 
                ${plan.isFeatured 
                    ? 'bg-sky-500 hover:bg-sky-400 text-white' 
                    : 'bg-slate-700 hover:bg-slate-600 text-gray-200'}`}
            >
                Tư Vấn Ngay
            </button>
        </div>
    );
};

const Pricing: React.FC<{ onContactClick: () => void }> = ({ onContactClick }) => {
  return (
    <section className="py-20 md:py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-100">Báo Giá Dịch Vụ</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
            Chọn gói dịch vụ phù hợp nhất với nhu cầu của bạn. Chúng tôi cung cấp các giải pháp linh hoạt để biến ý tưởng của bạn thành hiện thực.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
          {pricingPackages.map((plan) => (
            <PricingCard 
                key={plan.title} 
                plan={plan} 
                onContactClick={onContactClick} 
                className={plan.isFeatured ? 'md:col-span-2' : ''}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;