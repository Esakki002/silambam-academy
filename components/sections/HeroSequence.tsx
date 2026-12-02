'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { StaffLoader } from '@/components/ui/StaffLoader';
import { Button } from '@/components/ui/Button';

gsap.registerPlugin(ScrollTrigger);

interface HeroSequenceProps {
  heroType?: 'sequence' | 'video' | 'image';
  videoUrl?: string;
  imageUrl?: string;
  focalPoint?: string;
}

function dispatchNavbarVisibility(visible: boolean) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('hero-navbar-visibility', { detail: { visible } })
    );
  }
}

export function HeroSequence({
  heroType = 'sequence',
  videoUrl,
  imageUrl,
  focalPoint = 'center'
}: HeroSequenceProps) {
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState(0);
  const [revealActive, setRevealActive] = useState(false);
  const [revealProgress, setRevealProgress] = useState(0);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Store loaded images in ref
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef<number>(0);
  const framePathsRef = useRef<string[]>([]);
  const scrollTriggerInstanceRef = useRef<ScrollTrigger | null>(null);

  // Draw a frame to canvas with responsive 'cover' fitting & focal point
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = imagesRef.current[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    const imgWidth = img.naturalWidth;
    const imgHeight = img.naturalHeight;

    const imgRatio = imgWidth / imgHeight;
    const canvasRatio = canvasWidth / canvasHeight;

    let drawWidth: number;
    let drawHeight: number;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawWidth = canvasWidth;
      drawHeight = canvasWidth / imgRatio;
      offsetY = (canvasHeight - drawHeight) * 0.5;
    } else {
      drawHeight = canvasHeight;
      drawWidth = canvasHeight * imgRatio;

      if (focalPoint === 'left') {
        offsetX = 0;
      } else if (focalPoint === 'right') {
        offsetX = canvasWidth - drawWidth;
      } else {
        offsetX = (canvasWidth - drawWidth) * 0.5;
      }
    }

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, [focalPoint]);

  // Canvas resize handler (respecting capped dpr of 2)
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'medium';
    }

    drawFrame(currentFrameRef.current);
  }, [drawFrame]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(prefersReduced);

    if (heroType !== 'sequence' || prefersReduced) {
      dispatchNavbarVisibility(true);
      setLoading(false);
      setRevealActive(true);
      setRevealProgress(1);
      return;
    }

    // Keep navbar visible on mobile (<768px); hide on desktop/tablet while hero sequence plays
    dispatchNavbarVisibility(window.innerWidth < 768);

    let isMounted = true;
    let gsapCtx: gsap.Context | null = null;
    let isMobileMode = window.innerWidth < 768;
    let activeIsPortrait =
      window.innerWidth < 768 || window.matchMedia('(orientation: portrait)').matches;
    let desktopFramesList: string[] = [];
    let mobileFramesList: string[] = [];

    const loadFrameSet = async (framesToUse: string[], immediateIndex = 0) => {
      const total = framesToUse.length;
      if (total === 0) return;

      framePathsRef.current = framesToUse;
      const newImages = new Array<HTMLImageElement>(total);
      imagesRef.current = newImages;

      // Load current frame + first 20 frames immediately
      const priorityIndices = new Set<number>();
      priorityIndices.add(Math.min(immediateIndex, total - 1));
      for (let i = 0; i < Math.min(20, total); i++) {
        priorityIndices.add(i);
      }

      let loadedCount = 0;
      const priorityArr = Array.from(priorityIndices);
      const updateProgress = () => {
        if (!isMounted || imagesRef.current !== newImages) return;
        const pct = 15 + (loadedCount / priorityArr.length) * 85;
        setLoadProgress(pct);
      };

      await Promise.all(
        priorityArr.map((index) => {
          return new Promise<void>((resolve) => {
            const img = new Image();
            let settled = false;
            const finish = (ok: boolean) => {
              if (settled) return;
              settled = true;
              if (isMounted && imagesRef.current === newImages) {
                if (ok) {
                  newImages[index] = img;
                }
                loadedCount++;
                updateProgress();
                if (ok && index === Math.min(immediateIndex, total - 1)) {
                  resizeCanvas();
                  drawFrame(index);
                }
              }
              resolve();
            };

            img.onload = () => finish(true);
            img.onerror = () => finish(false);
            img.src = framesToUse[index];

            if (img.complete && img.naturalWidth > 0) {
              finish(true);
            }
          });
        })
      );

      if (!isMounted || imagesRef.current !== newImages) return;

      // Background load remaining frames in small batches
      const remaining: number[] = [];
      for (let i = 0; i < total; i++) {
        if (!priorityIndices.has(i)) remaining.push(i);
      }

      const batchSize = 15;
      let batchIdx = 0;

      const loadNextBatch = () => {
        if (!isMounted || imagesRef.current !== newImages || batchIdx >= remaining.length) return;
        const slice = remaining.slice(batchIdx, batchIdx + batchSize);

        Promise.all(
          slice.map((idx) => {
            return new Promise<void>((resolve) => {
              const img = new Image();
              img.src = framesToUse[idx];
              img.onload = () => {
                if (isMounted && imagesRef.current === newImages) {
                  newImages[idx] = img;
                }
                resolve();
              };
              img.onerror = () => resolve();
            });
          })
        ).then(() => {
          batchIdx += batchSize;
          if (batchIdx < remaining.length) {
            setTimeout(loadNextBatch, 30);
          }
        });
      };

      setTimeout(loadNextBatch, 80);
    };

    async function loadSequence() {
      try {
        setLoadProgress(5);
        const res = await fetch('/hero-sequence/frames.json');
        if (!res.ok) throw new Error('Could not load frames.json');
        const data = await res.json();
        if (isMounted) setLoadProgress(15);

        desktopFramesList = data.frames || [];
        mobileFramesList = data.mobileFrames || [];

        const useMobilePortrait = activeIsPortrait && mobileFramesList.length > 0;
        const framesToUse: string[] = useMobilePortrait ? mobileFramesList : desktopFramesList;

        if (framesToUse.length === 0) {
          throw new Error('No frames found in sequence');
        }

        await loadFrameSet(framesToUse, 0);

        if (!isMounted) return;
        setLoading(false);
        resizeCanvas();
        drawFrame(0);

        const total = framesToUse.length;
        ScrollTrigger.config({ ignoreMobileResize: true });
        if (isMobileMode) {
          ScrollTrigger.normalizeScroll(true);
        }

        const scrollDistance = isMobileMode ? '+=300%' : '+=450%';

        if (containerRef.current && pinWrapperRef.current) {
          gsapCtx = gsap.context(() => {
            const st = ScrollTrigger.create({
              trigger: containerRef.current,
              start: 'top top',
              end: scrollDistance,
              pin: true,
              scrub: 0.5,
              anticipatePin: 1,
              onUpdate: (self) => {
                const p = self.progress;
                const activeTotal = framePathsRef.current.length || total;

                if (p > 0.02) {
                  setHasScrolled(true);
                }

                const targetFrame = Math.min(activeTotal - 1, Math.floor(p * activeTotal));
                if (targetFrame !== currentFrameRef.current) {
                  currentFrameRef.current = targetFrame;
                  requestAnimationFrame(() => drawFrame(targetFrame));
                }

                // Reveal title & navbar at the end of the sequence (88-100%)
                if (p >= 0.88) {
                  setRevealActive(true);
                  const normalized = Math.min(1, Math.max(0, (p - 0.88) / 0.12));
                  setRevealProgress(normalized);
                  dispatchNavbarVisibility(true);
                } else {
                  setRevealActive(false);
                  setRevealProgress(0);
                  dispatchNavbarVisibility(false);
                }
              },
            });

            scrollTriggerInstanceRef.current = st;
          }, pinWrapperRef);
        }
      } catch (err) {
        console.warn('Hero sequence fallback active:', err);
        setLoading(false);
        setRevealActive(true);
        setRevealProgress(1);
        dispatchNavbarVisibility(true);
      }
    }

    loadSequence();

    const handleResize = () => {
      const nextIsPortrait =
        window.innerWidth < 768 || window.matchMedia('(orientation: portrait)').matches;

      if (nextIsPortrait !== activeIsPortrait && mobileFramesList.length > 0 && desktopFramesList.length > 0) {
        activeIsPortrait = nextIsPortrait;
        const nextSet = nextIsPortrait ? mobileFramesList : desktopFramesList;
        loadFrameSet(nextSet, currentFrameRef.current);
      } else {
        resizeCanvas();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      isMounted = false;
      dispatchNavbarVisibility(true);
      window.removeEventListener('resize', handleResize);
      if (isMobileMode) {
        ScrollTrigger.normalizeScroll(false);
      }
      if (scrollTriggerInstanceRef.current) {
        scrollTriggerInstanceRef.current.kill(true);
        scrollTriggerInstanceRef.current = null;
      }
      if (gsapCtx) {
        gsapCtx.revert();
      }
    };
  }, [heroType, drawFrame, resizeCanvas]);

  return (
    <div ref={pinWrapperRef}>
      <div
        ref={containerRef}
        className="relative w-full h-[100svh] min-h-[100dvh] overflow-hidden bg-navy select-none"
      >
        {heroType === 'image' && imageUrl && (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${imageUrl})` }}
          />
        )}

        {heroType === 'video' && videoUrl && (
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {(heroType === 'sequence' || !heroType) && (
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full object-cover block"
          />
        )}

        {/* Minimal Spinning Staff Loader */}
        {loading && (
          <div className="absolute inset-0 bg-navy flex items-center justify-center z-30 transition-opacity duration-500">
            <StaffLoader progress={loadProgress} label="Initialising sequence" size={56} />
          </div>
        )}

        {/* Subtle Scroll Hint */}
        {!loading && !hasScrolled && !revealActive && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none transition-opacity duration-300">
            <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-warm font-medium mb-1">
              Scroll to Explore
            </span>
            <ChevronDown className="w-4 h-4 text-saffron animate-bounce" />
          </div>
        )}

        {/* Title & Academy Reveal at 88-100% of Scroll */}
        <div
          aria-hidden={!revealActive && !reducedMotion}
          style={{
            opacity: reducedMotion ? 1 : revealActive ? (revealProgress > 0 ? revealProgress : 1) : 0,
            transform: reducedMotion
              ? 'translateY(0px)'
              : `translateY(${revealActive ? (1 - (revealProgress || 1)) * 24 : 24}px)`,
          }}
          className={`absolute inset-0 z-20 flex items-center justify-center px-4 sm:px-6 pt-16 transition-[opacity,transform] duration-300 ease-out ${
            revealActive || reducedMotion ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Soft dark vignette behind text */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/60 to-navy/35 pointer-events-none" />

          <div className="relative z-10 w-full max-w-4xl mx-auto text-center flex flex-col items-center justify-center bg-navy/70 border border-white/15 px-6 py-8 sm:px-10 sm:py-12 backdrop-blur-sm shadow-2xl">
            <div className="font-tamil text-saffron font-medium text-base sm:text-lg lg:text-xl tracking-widest uppercase mb-2 sm:mb-3">
              சிலம்பம்
            </div>

            <h1 className="font-serif font-black text-warm tracking-tight text-center leading-[1.08] mb-3 sm:mb-4 text-[clamp(1.75rem,6.2vw,4.5rem)]">
              TEAM J Silambam Academy
            </h1>

            <p className="text-sand text-sm sm:text-lg md:text-xl font-sans tracking-wide max-w-xl mx-auto leading-relaxed mb-6 sm:mb-8">
              Preserving Tradition, Developing Champions.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 w-full sm:w-auto">
              <Button
                href="/admission"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto min-h-[48px] shadow-lg"
              >
                Join the Academy
              </Button>
              <Link
                href="/gallery"
                className="text-xs sm:text-sm text-sand hover:text-saffron strike-underline font-medium tracking-wide py-2"
              >
                Watch Performances &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
