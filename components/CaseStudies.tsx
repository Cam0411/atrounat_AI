
import React, { useRef, useEffect, useCallback, useState } from 'react';

// Khai báo type cho Vimeo player để TypeScript nhận diện
declare const Vimeo: any;

const caseStudies = [
  {
    id: 'bds',
    category: 'TVC QUẢNG CÁO',
    title: 'Dự án Bất Động Sản',
    description: 'Một TVC quảng cáo đầy tham vọng, thể hiện sự sang trọng và hiện đại của một dự án bất động sản cao cấp. Chúng tôi đã sử dụng các kỹ thuật AI tiên tiến để tạo ra những cảnh quay mượt mà và hiệu ứng hình ảnh ấn tượng, truyền tải thành công thông điệp về một không gian sống đẳng cấp.',
    videoUrl: 'https://player.vimeo.com/video/1162937100?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    aspectRatio: 'aspect-[16/9]',
  },
  {
    id: 'honda',
    category: 'TVC QUẢNG CÁO',
    title: 'Dự án Honda',
    description: 'TVC này tập trung vào việc khơi dậy cảm giác tự do và phiêu lưu gắn liền với thương hiệu Honda. Bằng cách kết hợp cảnh quay thực tế với các yếu tố hình ảnh do AI tạo ra, chúng tôi đã tạo nên một câu chuyện trực quan hấp dẫn, thể hiện tinh thần đổi mới và hiệu suất của sản phẩm.',
    videoUrl: 'https://player.vimeo.com/video/1162937143?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    aspectRatio: 'aspect-[4/3]',
  },
  {
    id: 'baotin',
    category: 'TVC QUẢNG CÁO',
    title: 'Dự án Thi Nutri',
    description: 'Một TVC quảng cáo năng động và tươi mới cho sản phẩm Nutri. Chúng tôi đã sử dụng AI để tạo ra những hình ảnh sống động, truyền tải thông điệp về sức khỏe và năng lượng mà sản phẩm mang lại.',
    videoUrl: 'https://player.vimeo.com/video/1162939003?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    aspectRatio: 'aspect-[16/9]',
  },
  {
    id: 'vietjet',
    category: 'TVC QUẢNG CÁO',
    title: 'Dự án Hãng Bay Vietjet',
    description: 'Quảng cáo cho Vietjet thể hiện tinh thần trẻ trung, năng động và kết nối mọi người. Với sự hỗ trợ của AI trong việc xử lý hậu kỳ và tạo hiệu ứng, chúng tôi đã mang đến những khung hình ấn tượng, truyền tải thông điệp về những chuyến bay an toàn và thú vị.',
    videoUrl: 'https://player.vimeo.com/video/1162938875?title=0&byline=0&portrait=0&badge=0&autopause=0&player_id=0&app_id=58479',
    aspectRatio: 'aspect-[16/9]',
  },
];


const CaseStudySlide: React.FC<{ 
  study: typeof caseStudies[0], 
  isReversed?: boolean,
  registerPlayer: (id: string, player: any) => void
}> = ({ study, isReversed = false, registerPlayer }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (!iframeRef.current) return;
    
    const player = new Vimeo.Player(iframeRef.current);
    registerPlayer(study.id, player);

    return () => {
      player.destroy().catch(console.error);
    }
  }, [study.id, registerPlayer]);

  return (
    <div className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12`}>
      <div className="md:w-1/2 w-full">
        <div className={`${study.aspectRatio} w-full overflow-hidden rounded-xl shadow-2xl shadow-black/50 bg-black`}>
          <iframe
            ref={iframeRef}
            src={study.videoUrl}
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
            className="w-full h-full"
            title={study.title}
          ></iframe>
        </div>
      </div>
      <div className="md:w-1/2">
        <p className="tracking-widest text-sm text-sky-400">{study.category}</p>
        <h3 className="font-bold text-3xl leading-tight text-gray-100 mt-2">{study.title}</h3>
        <p className="text-gray-300 leading-relaxed mt-4">
          {study.description}
        </p>
        <a href="#" className="group inline-flex items-center mt-6 py-3 px-8 text-sm tracking-widest text-white font-bold bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 transition-all duration-300 transform hover:-translate-y-1 rounded-full shadow-lg shadow-sky-800/30 hover:shadow-xl hover:shadow-sky-600/40">
            <span>XEM CHI TIẾT</span>
        </a>
      </div>
    </div>
  );
};


const CaseStudies: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const playersRef = useRef<Map<string, any>>(new Map());
  const containerId = 'case-studies-section';

  const pauseCurrentVideo = useCallback(() => {
    if (caseStudies.length === 0) return;
    const currentStudyId = caseStudies[currentIndex].id;
    const player = playersRef.current.get(currentStudyId);
    if (player) {
      player.getPaused().then((paused: boolean) => {
        if (!paused) {
          player.pause().catch(console.error);
        }
      });
    }
  }, [currentIndex]);

  const handleExclusivePlay = useCallback((event: Event) => {
      const customEvent = event as CustomEvent;
      if (customEvent.detail.originId !== containerId) {
          pauseCurrentVideo();
      }
  }, [pauseCurrentVideo]);

  useEffect(() => {
    document.addEventListener('play-video-exclusive', handleExclusivePlay);
    return () => {
      document.removeEventListener('play-video-exclusive', handleExclusivePlay);
    };
  }, [handleExclusivePlay]);

  const goToSlide = useCallback((index: number) => {
    pauseCurrentVideo();
    setCurrentIndex(index);
  }, [pauseCurrentVideo]);

  const goToNext = useCallback(() => {
    goToSlide(currentIndex === caseStudies.length - 1 ? 0 : currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const goToPrev = useCallback(() => {
    goToSlide(currentIndex === 0 ? caseStudies.length - 1 : currentIndex - 1);
  }, [currentIndex, goToSlide]);

  const handlePlay = useCallback((playedId: string) => {
    playersRef.current.forEach((player, id) => {
      if (id !== playedId) {
        player.pause().catch(() => {});
      }
    });
    document.dispatchEvent(new CustomEvent('play-video-exclusive', { 
      detail: { originId: containerId } 
    }));
  }, []);

  const registerPlayer = useCallback((id: string, player: any) => {
    playersRef.current.set(id, player);
    player.on('play', () => handlePlay(id));
  }, [handlePlay]);

  return (
    <section className="py-20 md:py-32 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100">Thành Quả Của Chúng Tôi</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-300">
                Mỗi dự án là một câu chuyện độc đáo về sự hợp tác và đổi mới. Khám phá các case study nổi bật của chúng tôi.
            </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto relative">
        <div className="overflow-hidden">
            <div className="flex transition-transform duration-700 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
                {caseStudies.map((study, index) => (
                    <div key={study.id} className="w-full flex-shrink-0 px-4 md:px-8">
                        <CaseStudySlide 
                            study={study} 
                            isReversed={index % 2 !== 0}
                            registerPlayer={registerPlayer}
                        />
                    </div>
                ))}
            </div>
        </div>
        
        {/* Navigation Arrows */}
        <button onClick={goToPrev} className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-4 text-white bg-slate-800/50 hover:bg-slate-700/80 rounded-full p-3 transition-all duration-300 z-10" aria-label="Previous slide">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
        </button>
        <button onClick={goToNext} className="absolute top-1/2 -translate-y-1/2 right-0 md:-right-4 text-white bg-slate-800/50 hover:bg-slate-700/80 rounded-full p-3 transition-all duration-300 z-10" aria-label="Next slide">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
        </button>
        
        {/* Pagination Dots */}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 flex space-x-3">
            {caseStudies.map((_, index) => (
                <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                        currentIndex === index ? 'bg-sky-400' : 'bg-slate-600 hover:bg-slate-500'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;