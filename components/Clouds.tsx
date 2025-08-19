'use client';

import Image from 'next/image';

const cloudAnimation = {
  animationName: 'cloudMove',
  animationTimingFunction: 'linear',
  animationIterationCount: 'infinite',
  animationFillMode: 'forwards',
};

export default function Clouds() {
  return (
    <>
      <style jsx>{`
        @keyframes cloudMove {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>

      <div className="absolute inset-0 pointer-events-none z-20">
        {/* Mobile Cloud */}
        <div
          className="absolute bottom-0 left-0 opacity-80 md:hidden"
          style={{
            ...cloudAnimation,
            animationDuration: '20s',
            animationDelay: '2s',
            willChange: 'transform',
          }}
        >
          <Image
            src="/navarasu/img/cloud1.webp"
            alt="Cloud 1"
            width={800}
            height={240}
            sizes="100vw"
            priority
          />
        </div>

        {/* Desktop Clouds */}
        <div className="hidden md:block">
          <div
            className="absolute bottom-0 left-1/4 opacity-80"
            style={{
              ...cloudAnimation,
              animationDuration: '25s',
              animationDelay: '3s',
              willChange: 'transform',
            }}
          >
            <Image
              src="/navarasu/img/cloud2.webp"
              alt="Cloud 2"
              width={1200}
              height={675}
              sizes="50vw"
              loading="lazy"
            />
          </div>

          <div
            className="absolute bottom-0 left-1/2 opacity-80"
            style={{
              ...cloudAnimation,
              animationDuration: '30s',
              animationDelay: '4s',
              willChange: 'transform',
            }}
          >
            <Image
              src="/navarasu/img/cloud3.webp"
              alt="Cloud 3"
              width={1200}
              height={415}
              sizes="50vw"
              loading="lazy"
            />
          </div>

          <div
            className="absolute bottom-0 left-[75%] opacity-80"
            style={{
              ...cloudAnimation,
              animationDuration: '35s',
              animationDelay: '5s',
              willChange: 'transform',
            }}
          >
            <Image
              src="/navarasu/img/cloud4.webp"
              alt="Cloud 4"
              width={1200}
              height={480}
              sizes="50vw"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </>
  );
}
