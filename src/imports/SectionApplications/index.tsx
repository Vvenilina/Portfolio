import imgApplicationImageBillboard from "./1f4499276a28e165482717c3bb1cc3486fc8c712.png";
import imgApplicationImageCityPosters from "./5bc6e826b9f079a929f502a2d52a13db0549cd54.png";
import imgApplicationImageGiftPackaging from "./2d2da252e3f0e9cde7fbdc56b36462585b0a8d73.png";

function ApplicationImageBillboard() {
  return (
    <div className="absolute h-[684px] left-[112px] rounded-[28px] shadow-[0px_24px_40px_0px_rgba(17,10,24,0.32)] top-[372px] w-[1216px]" data-name="Application image / Billboard">
      <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[28px] size-full" src={imgApplicationImageBillboard} />
    </div>
  );
}

function ApplicationImageCityPosters() {
  return (
    <div className="absolute flex h-[333.048px] items-center justify-center left-[108.76px] top-[1156.6px] w-[590.589px]">
      <div className="flex-none rotate-[-0.1deg]">
        <div className="h-[332px] relative rounded-[26px] shadow-[0px_22px_36px_0px_rgba(17,10,24,0.32)] w-[590px]" data-name="Application image / City posters">
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[26px] size-full" src={imgApplicationImageCityPosters} />
        </div>
      </div>
    </div>
  );
}

function ApplicationImageGiftPackaging() {
  return (
    <div className="absolute flex h-[342.246px] items-center justify-center left-[738px] top-[1141.7px] w-[595.704px]">
      <div className="-rotate-1 flex-none">
        <div className="h-[332px] relative rounded-[26px] shadow-[0px_22px_36px_0px_rgba(17,10,24,0.32)] w-[590px]" data-name="Application image / Gift packaging">
          <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[26px] size-full" src={imgApplicationImageGiftPackaging} />
        </div>
      </div>
    </div>
  );
}

function ApplicationsTakeaway() {
  return (
    <div className="[word-break:break-word] absolute bg-[#f5dc67] h-[220px] left-[112px] overflow-clip rounded-[30px] top-[1555px] w-[1216px]" data-name="Applications takeaway">
      <p className="absolute font-['Cormorant_Garamond:SemiBold',sans-serif] font-semibold leading-none left-[36px] text-[#2d1b3c] text-[40px] top-[34px] w-[690px]">A small set of distinctive assets makes the identity flexible at every scale.</p>
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[40px] leading-[1.2] left-[36px] text-[#6a4b9b] text-[14px] top-[144px] tracking-[1.12px] w-[720px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Mascot-led · Colour-coded · Packaging-first · Campaign-ready
      </p>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[40px] leading-[1.5] left-[812px] text-[#4f3a56] text-[17px] top-[64px] w-[350px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The same visual ingredients remain recognisable from a pouch to a street-scale placement.
      </p>
    </div>
  );
}

export default function SectionApplications() {
  return (
    <div className="bg-[#6a4b9b] relative size-full" data-name="Section / Applications">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[42px] leading-[1.25] left-[112px] text-[#f5dc67] text-[12px] top-[78px] tracking-[1.44px] w-[230px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        07 / APPLICATIONS
      </p>
      <div className="[word-break:break-word] absolute font-['Cormorant_Garamond:SemiBold',sans-serif] font-semibold h-[42px] leading-[0] left-[112px] text-[#fef8f3] text-[68px] top-[124px] w-[560px]">
        <p className="leading-[0.98] mb-0">From pack to</p>
        <p className="leading-[0.98]">city streets.</p>
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[42px] leading-[1.55] left-[776px] text-[#eee5f4] text-[18px] top-[158px] w-[540px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The brand language extends beyond the pouch into advertising and gifting—keeping the mascot, colour and optimistic tone consistent at every scale.
      </p>
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[42px] leading-[1.25] left-[112px] text-[#f5dc67] text-[11px] top-[332px] tracking-[1.32px] w-[280px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        LARGE-FORMAT CAMPAIGN
      </p>
      <ApplicationImageBillboard />
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[normal] left-[112px] text-[#f5dc67] text-[11px] top-[1110px] tracking-[1.32px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        CITY POSTERS
      </p>
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[normal] left-[738px] text-[#f5dc67] text-[11px] top-[1110px] tracking-[1.32px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        GIFT EXPERIENCE
      </p>
      <ApplicationImageCityPosters />
      <ApplicationImageGiftPackaging />
      <ApplicationsTakeaway />
    </div>
  );
}