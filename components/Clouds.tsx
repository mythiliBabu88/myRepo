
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

// 'use client';
// import Image from 'next/image';

// export default function Clouds() {
//   return (
//     <div className="absolute bottom-0 left-0 w-full h-full overflow-hidden z-20 ">
//       {/* Cloud 2 */}
//       <div className="absolute bottom-0 animate-[cloudMove_30s_linear_infinite_-6s] opacity-80">
        
//              <Image
//           src="/navarasu/img/cloud1.webp"
//           alt="Cloud 2"
//           width={1920}
//           height={583}
        
//           quality={70}
//           sizes="100vw"
//           className="block border-none w-full h-auto"
//         />
//         <Image
//           src="/navarasu/img/cloud2.webp"
//           alt="Cloud 2"
//           width={1920}
//           height={1152}
        
//           quality={70}
//           sizes="100vw"
//           className="block border-none w-full h-auto"
//         />
//       </div>

//       {/* Cloud 3 */}
//       <div className="absolute bottom-0 animate-[cloudMove_40s_linear_infinite_-8s] opacity-80">
//         <Image
//           src="/navarasu/img/cloud3.webp"
//           alt="Cloud 3"
//           width={1920}
//           height={701}
          
//           quality={70}
//           sizes="100vw"
//           className="block border-none w-full h-auto"
//         />
//       </div>

//       {/* Cloud 4 */}
//       <div className="absolute bottom-0 animate-[cloudMove_50s_linear_infinite_-10s] opacity-80">
//         <Image
//           src="/navarasu/img/cloud4.webp"
//           alt="Cloud 4"
//           width={1920}
//           height={815}
        
//           quality={70}
//           sizes="100vw"
//           className="block border-none w-full h-auto"
//         />
//       </div>
//     </div>
//   );
// }






'use client';
import Image from 'next/image';

export default function Clouds() {
  return (
    <div className="absolute bottom-0 left-0 w-full h-full overflow-hidden z-50 pointer-events-none">
      {/* Cloud 1 */}
      <div className="absolute bottom-0 animate-[cloudMove_20s_linear_infinite_-4s] opacity-80">
        <Image
          src="/navarasu/img/cloud1.webp"
          alt="Cloud 1"
          width={1920}
          height={583}
          quality={70}
          priority
          className="block border-none w-full h-auto"
          sizes="100vw"
        />
      </div>

      {/* Cloud 2 */}
      <div className="absolute bottom-0 animate-[cloudMove_30s_linear_infinite_-6s] opacity-80">
        <Image
          src="/navarasu/img/cloud2.webp"
          alt="Cloud 2"
          width={1920}
          height={1152}
          loading="lazy"
          quality={70}
          sizes="100vw"
          className="block border-none w-full h-auto"
        />
      </div>

      {/* Cloud 3 */}
      <div className="absolute bottom-0 animate-[cloudMove_40s_linear_infinite_-8s] opacity-80">
        <Image
          src="/navarasu/img/cloud3.webp"
          alt="Cloud 3"
          width={1920}
          height={701}
          loading="lazy"
          quality={70}
          sizes="100vw"
          className="block border-none w-full h-auto"
        />
      </div>

      {/* Cloud 4 */}
      <div className="absolute bottom-0 animate-[cloudMove_50s_linear_infinite_-10s] opacity-80">
        <Image
          src="/navarasu/img/cloud4.webp"
          alt="Cloud 4"
          width={1920}
          height={815}
          loading="lazy"
          quality={70}
          sizes="100vw"
          className="block border-none w-full h-auto"
        />
      </div>
    </div>
 );
}
