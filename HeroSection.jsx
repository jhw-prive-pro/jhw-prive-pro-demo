import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/**
 * HeroSection — JHW Privé Pro
 * - 애니메이션은 히어로(.hero-anim) 내부에만 적용
 * - 아래 섹션은 정적 텍스트/카드만 배치 (ScrollTrigger 미사용)
 * - React Bits(https://reactbits.dev) 배경 컴포넌트(예: Aurora / GridMotion)를
 *   <div className="hero-bg" /> 위치에 그대로 끼워 넣을 수 있는 구조
 */
export default function HeroSection() {
  const container = useRef(null);

  useGSAP(
    () => {
      gsap.from(".hero-anim", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: "power3.out",
        clearProps: "transform",
      });
    },
    { scope: container }
  );

  return (
    <header ref={container} className="relative min-h-[92vh] bg-[#0b0f14] text-[#f4f6f8] overflow-hidden px-[6vw] pt-7 pb-14 flex flex-col justify-between">
      {/* React Bits 배경 컴포넌트 교체 지점 */}
      <div className="hero-bg pointer-events-none absolute inset-0 opacity-70" />

      <nav className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
        <div className="font-bold tracking-[0.14em] flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#38bdf8]" />
          JHW Privé Pro
        </div>
        <div className="hidden md:flex gap-7 text-sm text-slate-400">
          <a href="#capabilities">기술 역량</a>
          <a href="#process">진행 방식</a>
          <a href="#contact">문의</a>
        </div>
      </nav>

      <div className="relative z-10 max-w-4xl my-auto py-16">
        <p className="hero-anim inline-block text-xs font-bold tracking-[0.12em] uppercase text-[#38bdf8] bg-[#38bdf8]/15 border border-[#38bdf8]/30 px-3.5 py-1.5 rounded-full mb-6">
          Precision Mechanical Engineering
        </p>
        <h1 className="hero-anim text-4xl md:text-6xl font-black leading-[1.14] tracking-tight mb-6">
          반도체·자동화 장비의
          <br />
          <span className="text-[#38bdf8]">정밀 설계</span>를 양산까지.
        </h1>
        <p className="hero-anim text-slate-300 text-lg max-w-xl mb-9">
          컨셉 구상부터 3D 기구설계, 부품 공차 검토, 양산 셋업까지 한 팀이 책임집니다.
          불필요한 공정을 줄이고 현장에서 바로 돌아가는 장비 구조를 만듭니다.
        </p>
        <div className="hero-anim flex flex-wrap gap-3.5">
          <a href="#contact" className="bg-[#38bdf8] text-[#06131f] font-bold px-6 py-3.5 rounded-lg">
            프로젝트 상담 요청
          </a>
          <a href="#capabilities" className="border border-white/20 text-white px-6 py-3.5 rounded-lg">
            주요 역량 보기
          </a>
        </div>
      </div>

      <div className="hero-anim relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 border-t border-white/10 pt-6">
        <div>
          <div className="text-2xl font-bold">±0.02mm</div>
          <div className="text-sm text-slate-400">고속 이송 유닛 설계 정밀도 기준</div>
        </div>
        <div>
          <div className="text-2xl font-bold">48h</div>
          <div className="text-sm text-slate-400">초기 레이아웃 검토 평균 회신</div>
        </div>
        <div>
          <div className="text-2xl font-bold">대표이사 정현우</div>
          <div className="text-sm text-slate-400">JHW Privé Pro</div>
        </div>
      </div>
    </header>
  );
}
