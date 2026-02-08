
import React, { useRef, useEffect, useState, useCallback } from 'react';

// Khai báo type cho Vimeo player để TypeScript nhận diện
declare const Vimeo: any;

const featuredFashionProject = {
    id: 'fashion-story-featured',
    title: 'Câu chuyện về thời trang',
    category: 'PHIM THỜI TRANG',
    // URL đã được tối ưu để cho phép điều khiển âm thanh qua API
    videoUrl: 'https://player.vimeo.com/video/1162941609?autoplay=1&loop=1&title=0&byline=0&portrait=0&controls=0&app_id=58479',
    aspectRatio: 'aspect-[16/9]',
};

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

const FashionProjects: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const playerRef = useRef<any>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const containerId = 'fashion-projects-section';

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
            player.setVolume(0).catch(console.error);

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
        <section ref={sectionRef} className="py-20 md:py-32">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className={`group relative ${featuredFashionProject.aspectRatio} w-full overflow-hidden rounded-xl shadow-2xl shadow-black/50 bg-black`}>
                    <iframe
                        ref={iframeRef}
                        src={featuredFashionProject.videoUrl}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                        className="w-full h-full pointer-events-none"
                        title={featuredFashionProject.title}
                    ></iframe>

                    <div className={`absolute inset-0 flex flex-col items-center justify-center bg-black/40 text-center p-8 pointer-events-none transition-all duration-500 ease-in-out ${isPlaying ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
                         <p className="tracking-widest text-sm text-sky-400">{featuredFashionProject.category}</p>
                         <h2 className="mt-2 font-bold text-4xl md:text-5xl text-white drop-shadow-xl">{featuredFashionProject.title}</h2>
                    </div>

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
            </div>
        </section>
    );
};

export default FashionProjects;