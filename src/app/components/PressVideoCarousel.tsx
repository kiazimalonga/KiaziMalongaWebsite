import { useRef, useEffect, useCallback } from 'react';
import { ExternalLink } from 'lucide-react';
import { MASONRY_COLUMNS } from '../data/pressItems';

function getEmbedUrl(url: string) {
  const videoId = url.split('watch?v=')[1]?.split('&')[0];
  return `https://www.youtube.com/embed/${videoId}`;
}

export default function PressVideoCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const middleSetRef = useRef<HTMLDivElement>(null);
  const trailingSetRef = useRef<HTMLDivElement>(null);
  const cycleWidthRef = useRef<number>(0);
  const isWrappingRef = useRef<boolean>(false);

  // Drag-to-scroll state for desktop mouse users
  const dragStateRef = useRef<{
    isDown: boolean;
    startX: number;
    startScrollLeft: number;
    hasMoved: boolean;
  }>({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    hasMoved: false
  });

  const measureAndCenter = useCallback(() => {
    const track = trackRef.current;
    const middleSet = middleSetRef.current;
    const trailingSet = trailingSetRef.current;
    if (!track || !middleSet || !trailingSet) return;

    const cycleWidth = trailingSet.offsetLeft - middleSet.offsetLeft;
    if (cycleWidth <= 0) return;

    const prevCycle = cycleWidthRef.current;
    cycleWidthRef.current = cycleWidth;

    // On initial mount, start slightly before the middle set so cards visibly bleed off both edges
    if (prevCycle === 0) {
      track.scrollLeft = Math.max(0, middleSet.offsetLeft - 56);
    }
  }, []);

  useEffect(() => {
    measureAndCenter();

    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      measureAndCenter();
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [measureAndCenter]);

  const handleScroll = useCallback(() => {
    if (isWrappingRef.current) return;
    const track = trackRef.current;
    const cycleWidth = cycleWidthRef.current;
    if (!track || cycleWidth <= 0) return;

    const lowThreshold = cycleWidth * 0.25;
    const highThreshold = cycleWidth * 1.95;

    if (track.scrollLeft < lowThreshold) {
      isWrappingRef.current = true;
      track.scrollLeft += cycleWidth;
      requestAnimationFrame(() => {
        isWrappingRef.current = false;
      });
    } else if (track.scrollLeft > highThreshold) {
      isWrappingRef.current = true;
      track.scrollLeft -= cycleWidth;
      requestAnimationFrame(() => {
        isWrappingRef.current = false;
      });
    }
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || e.button !== 0) return;

    dragStateRef.current = {
      isDown: true,
      startX: e.pageX,
      startScrollLeft: track.scrollLeft,
      hasMoved: false
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const drag = dragStateRef.current;
    if (!track || !drag.isDown) return;

    const delta = e.pageX - drag.startX;
    if (Math.abs(delta) > 6) {
      drag.hasMoved = true;
    }
    if (drag.hasMoved) {
      e.preventDefault();
      track.scrollLeft = drag.startScrollLeft - delta;
    }
  };

  const handleMouseUpOrLeave = () => {
    dragStateRef.current.isDown = false;
    // Reset hasMoved after click event fires
    setTimeout(() => {
      dragStateRef.current.hasMoved = false;
    }, 0);
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (dragStateRef.current.hasMoved) {
      e.preventDefault();
    }
  };

  const renderSet = (
    setKey: string,
    isClone: boolean,
    setRef?: React.RefObject<HTMLDivElement | null>
  ) => (
    <div
      key={setKey}
      ref={setRef}
      aria-hidden={isClone || undefined}
      className="flex flex-row items-center md:items-stretch gap-4 md:gap-5 flex-shrink-0"
    >
      {MASONRY_COLUMNS.map((column) => (
        <div
          key={`${setKey}-${column.id}`}
          className={`flex flex-row md:flex-col items-center md:items-stretch gap-4 md:gap-5 flex-shrink-0 md:h-[460px] lg:h-[490px] ${column.desktopWidthClass}`}
        >
          {column.slots.map((slot, slotIndex) => {
            const { item, desktopFlexClass, mobileSizeClass } = slot;
            const itemKey = `${setKey}-${column.id}-${slotIndex}`;

            return (
              <div
                key={itemKey}
                className={`flex-shrink-0 md:w-full md:max-w-none md:h-auto md:aspect-auto ${mobileSizeClass} ${desktopFlexClass} min-h-0`}
              >
                {item.type === 'youtube' ? (
                  <div className="w-full h-full rounded-2xl overflow-hidden shadow-[0_12px_32px_-8px_rgba(100,32,0,0.32)] bg-black/90">
                    <iframe
                      src={getEmbedUrl(item.url)}
                      title={item.title}
                      loading="lazy"
                      tabIndex={isClone ? -1 : undefined}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isClone ? -1 : undefined}
                    onClick={handleLinkClick}
                    draggable={false}
                    className="w-full h-full flex flex-col rounded-2xl bg-white hover:bg-[#FFFBF6] p-5 lg:p-6 shadow-[0_10px_30px_-8px_rgba(120,40,0,0.24)] hover:shadow-[0_18px_40px_-10px_rgba(120,40,0,0.36)] hover:-translate-y-1 transition-all duration-300 ease-out group cursor-pointer select-none overflow-hidden focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#FF6700]"
                  >
                    {/* Publication header */}
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-orange-100 flex-shrink-0">
                      <span
                        className="text-[#C84B00] text-xs sm:text-sm tracking-wide uppercase truncate"
                        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 700 }}
                      >
                        {item.publication}
                      </span>
                      <ExternalLink
                        aria-hidden="true"
                        className="w-4 h-4 flex-shrink-0 text-gray-400 group-hover:text-[#C84B00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                      />
                    </div>

                    {/* Article headline */}
                    <div className="flex-1 flex items-center pt-3 min-h-0 overflow-hidden">
                      <h3
                        className="text-gray-900 text-base lg:text-lg leading-snug"
                        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 600 }}
                      >
                        {item.title}
                      </h3>
                    </div>
                  </a>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );

  return (
    <div
      className="w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label="Press appearances and reviews"
    >
      {/* Full-bleed horizontal scrolling masonry track */}
      <div
        ref={trackRef}
        tabIndex={0}
        aria-label="Press appearances, scroll horizontally"
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className="press-masonry-track flex flex-row gap-4 md:gap-5 overflow-x-auto py-8 sm:py-10 cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-[-4px]"
        style={{
          overscrollBehaviorX: 'contain',
          touchAction: 'pan-x pan-y'
        }}
      >
        {renderSet('clone-leading', true)}
        {renderSet('primary', false, middleSetRef)}
        {renderSet('clone-trailing', true, trailingSetRef)}
      </div>
    </div>
  );
}
