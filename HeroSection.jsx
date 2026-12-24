import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/**
 * HeroSection — JHW Privé Pro (AI COMMANDER)
 * Style: 01 Dark Command Center × Apple Pro minimal aesthetic
 * - 애니메이션은 히어로 내부(.hero-anim, .aura)에만 적용
 * - 아래 섹션은 정적 텍스트·벤토 카드만 배치
 */
export default function HeroSection() {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap.from(".hero-anim", {
        y: 28,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: "power4.out",
        clearProps: "transform",
      });
      gsap.to(".aura", {
        scale: 1.08,
        opacity: 0.85,
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: container }
  );

  return (
    <header
      ref={container}
      className="relative min-h-[100svh] bg-black text-[#f5f5f7] px-[6vw] pt-32 pb-16 flex flex-col items-center justify-center text-center overflow-hidden"
    >
      {/* Glassmorphic sticky nav */}
      <nav className="fixed top-0 inset-x-0 z-50 h-[52px] px-[6vw] flex items-center justify-between bg-black/70 backdrop-blur-xl border-b border-white/10">
        <a href="#" className="text-sm font-bold flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]" />
          JHW Privé Pro
        </a>
        <div className="hidden md:flex gap-7 text-xs text-neutral-300">
          <a href="#architecture">Architecture</a>
          <a href="#command">Command Flow</a>
          <a href="#contact">Leadership</a>
        </div>
        <a href="#command" className="text-xs font-semibold bg-[#f5f5f7] text-black px-3.5 py-1.5 rounded-full">
          시작하기
        </a>
      </nav>

      {/* Ambient aura (replace/stack with React Bits Aurora if desired) */}
      <div
        className="aura pointer-events-none absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(82vw,900px)] h-[min(56vw,520px)] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 35% 50%, rgba(56,189,248,0.28) 0%, transparent 62%), radial-gradient(ellipse at 68% 48%, rgba(52,211,153,0.20) 0%, transparent 58%)",
        }}
      />

      <div className="relative z-10 max-w-4xl flex flex-col items-center">
        <p className="hero-anim text-sm font-semibold tracking-[0.18em] uppercase bg-gradient-to-r from-[#38bdf8] to-[#34d399] bg-clip-text text-transparent mb-4">
          AI COMMANDER
        </p>
        <h1 className="hero-anim text-5xl md:text-8xl font-black leading-[1.06] tracking-tight mb-6 break-keep">
          AI를 쓰는 게 아니라,
          <br />
          <span className="bg-gradient-to-r from-white via-[#38bdf8] to-[#34d399] bg-clip-text text-transparent">
            지휘합니다.
          </span>
        </h1>
        <p className="hero-anim text-lg md:text-2xl text-[#a1a1a6] max-w-2xl leading-relaxed mb-9 break-keep">
          단순히 묻고 답을 받는 수준을 넘어.
          <br />
          AI를 깊게 연구하고, 검증된 체계로 통제해 현실의 결과로 완성하는 지휘 본부.
        </p>
        <div className="hero-anim flex flex-wrap justify-center items-center gap-4 mb-12">
          <a href="#architecture" className="bg-[#38bdf8] text-[#031018] font-bold px-7 py-3 rounded-full">
            AI COMMANDER 살펴보기
          </a>
          <a href="#command" className="text-[#38bdf8] font-medium px-3 py-3 hover:underline">
            COMMAND FLOW 보기 ›
          </a>
        </div>
      </div>

      <div className="hero-anim relative z-10 inline-flex flex-wrap justify-center items-center gap-x-4 gap-y-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-semibold tracking-[0.14em] text-neutral-300">
        <span>EXPLORE</span>
        <span className="text-white/25">›</span>
        <span>VERIFY</span>
        <span className="text-white/25">›</span>
        <span>APPROVE</span>
        <span className="text-white/25">›</span>
        <span className="text-[#34d399]">EXECUTE</span>
      </div>

      <p className="hero-anim relative z-10 mt-5 text-xs text-[#86868b]">
        JHW Privé Pro · CEO Hyunwoo Jeong
      </p>
    </header>
  );
}
