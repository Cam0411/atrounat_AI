
import React, { useRef, useEffect, useState, useCallback } from 'react';

// Khai báo type cho Vimeo player để TypeScript nhận diện
declare const Vimeo: any;

// Component SVG cho icon Pause
const PauseIcon: React.FC = () => (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h1a1 1 0 001-1V8a1 1 0 00-1-1H8zm3 0a1 1 0 00-1 1v4a1 1 0 001 1h1a1 1 0 001-1V8a1 1 0 00-1-1h-1z" clipRule="evenodd"></path>
    </svg>
);

// Component SVG cho icon Play
const PlayIcon: React.FC = () => (
    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path>
    </svg>
);


const FeaturedProject: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const playerRef = useRef<any>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const containerId = 'featured-project-section';

    const handleExclusivePlay = useCallback((event: Event) => {
        const customEvent = event as CustomEvent;
        if (customEvent.detail.originId !== containerId && playerRef.current) {
            playerRef.current.pause().catch(console.error);
        }
    }, []);

    useEffect(() => {
        if (!iframeRef.current) return;
        
        const player = new Vimeo.Player(iframeRef.current);
        playerRef.current = player;

        player.ready().then(() => {
            player.setLoop(true).catch(console.error);
            player.setVolume(0).catch(console.error); // Bắt đầu tắt tiếng để autoplay

            player.on('play', () => {
                setIsPlaying(true);
                document.dispatchEvent(new CustomEvent('play-video-exclusive', { 
                  detail: { originId: containerId } 
                }));
            });
            player.on('pause', () => setIsPlaying(false));
        });

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (playerRef.current) {
                        if (entry.isIntersecting) {
                            playerRef.current.getPaused().then((paused: boolean) => {
                                if (paused) {
                                    playerRef.current.play().catch((e: any) => {
                                        // Safely check for autoplay error to suppress console logs.
                                        const isNotAllowedError = (typeof e === 'object' && e !== null && e.name === 'NotAllowedError');
                                        if (!isNotAllowedError) {
                                            console.error("Player error:", e);
                                        }
                                    });
                                }
                            });
                        } else {
                            playerRef.current.getPaused().then((paused: boolean) => {
                                if (!paused) {
                                    playerRef.current.pause().catch(console.error);
                                }
                            });
                        }
                    }
                });
            },
            {
                root: null, 
                threshold: 0.5, 
            }
        );

        const currentSection = sectionRef.current;
        if (currentSection) {
            observer.observe(currentSection);
        }

        document.addEventListener('play-video-exclusive', handleExclusivePlay);

        return () => {
            if (currentSection) {
                observer.unobserve(currentSection);
            }
            if (playerRef.current) {
                playerRef.current.destroy().catch(console.error);
            }
            document.removeEventListener('play-video-exclusive', handleExclusivePlay);
        };
    }, [handleExclusivePlay]);


    const togglePlay = () => {
        if (!playerRef.current) return;
        const player = playerRef.current;
        
        player.getPaused().then((paused: boolean) => {
            if (paused) {
                player.play().catch(console.error);
                player.getVolume().then((volume: number) => {
                    if (volume === 0) {
                        player.setVolume(1).catch(console.error);
                    }
                });
            } else {
                player.pause().catch(console.error);
            }
        });
    };


  return (
    <section ref={sectionRef} className="py-20 md:py-32 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
            <div className="flex items-center space-x-4 text-sky-400 tracking-widest uppercase text-sm font-semibold">
                <span>Giải pháp của Astronaut AI</span>
            </div>
            
            <div className="group relative mt-12 rounded-xl overflow-hidden shadow-2xl shadow-black/50 aspect-video bg-black">
                 <iframe 
                    ref={iframeRef}
                    src="https://player.vimeo.com/video/1162949393?loop=1&title=0&byline=0&portrait=0&controls=0&app_id=58479"
                    frameBorder="0" 
                    allow="autoplay; fullscreen; picture-in-picture"
                    className="w-full h-full pointer-events-none"
                    title="Vấn Đề Sản Xuất Video Hiện Nay"
                ></iframe>
                
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button 
                        onClick={togglePlay} 
                        className="text-white bg-black/50 rounded-full p-4 hover:bg-black/70 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-opacity-75 transition-all"
                        aria-label={isPlaying ? "Tạm dừng video" : "Phát video"}
                    >
                        {isPlaying ? <PauseIcon /> : <PlayIcon />}
                    </button>
                </div>
            </div>
            
            <div className="mt-12 md:mt-20 flex flex-col md:flex-row items-start gap-8">
                <div className="flex-shrink-0 md:w-1/3 flex flex-col items-start">
                    <h2 className="font-bold text-3xl md:text-4xl leading-tight text-gray-100">Vấn Đề Sản Xuất Video Hiện Nay</h2>
                </div>
                <div className="md:w-2/3">
                    <p className="text-gray-300 leading-relaxed max-w-2xl">
                        Sản xuất video truyền thống thường đối mặt với nhiều thách thức: chi phí cao, thời gian sản xuất kéo dài và quy trình phức tạp. Công nghệ AI của chúng tôi ra đời để giải quyết những vấn đề này, mang đến một giải pháp hiệu quả, nhanh chóng và đột phá, giúp bạn hiện thực hóa ý tưởng mà không bị giới hạn bởi các rào cản truyền thống.
                    </p>
                    <a href="#du-an" className="group inline-flex items-center mt-8 py-3 px-8 text-sm tracking-widest text-white font-bold bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 transition-all duration-300 transform hover:-translate-y-1 rounded-full shadow-lg shadow-sky-800/30 hover:shadow-xl hover:shadow-sky-600/40">
                        <span>KHÁM PHÁ GIẢI PHÁP</span>
                    </a>
                </div>
            </div>
        </div>
    </section>
  );
};

export default FeaturedProject;