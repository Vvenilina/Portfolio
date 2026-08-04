function OutcomeMetricMascotLedIdentity() {
  return (
    <div className="[word-break:break-word] absolute bg-[#2d1b3c] font-semibold h-[190px] left-[112px] overflow-clip rounded-[26px] top-[430px] w-[376px]" data-name="Outcome metric / Mascot-led identity">
      <p className="absolute font-['Cormorant_Garamond:SemiBold',sans-serif] h-[40px] leading-none left-[26px] text-[#f5dc67] text-[42px] top-[26px] w-[90px]">01</p>
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] h-[40px] leading-[1.3] left-[26px] text-[#fef8f3] text-[17px] top-[104px] w-[320px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Mascot-led identity
      </p>
    </div>
  );
}

function OutcomeMetricRecipeVariants() {
  return (
    <div className="[word-break:break-word] absolute bg-[#2d1b3c] font-semibold h-[190px] left-[512px] overflow-clip rounded-[26px] top-[430px] w-[376px]" data-name="Outcome metric / Recipe variants">
      <p className="absolute font-['Cormorant_Garamond:SemiBold',sans-serif] h-[40px] leading-none left-[26px] text-[#f5dc67] text-[42px] top-[26px] w-[90px]">05</p>
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] h-[40px] leading-[1.3] left-[26px] text-[#fef8f3] text-[17px] top-[104px] w-[320px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Recipe variants
      </p>
    </div>
  );
}

function OutcomeMetricCampaignTouchpoints() {
  return (
    <div className="[word-break:break-word] absolute bg-[#2d1b3c] font-semibold h-[190px] left-[912px] overflow-clip rounded-[26px] top-[430px] w-[376px]" data-name="Outcome metric / Campaign touchpoints">
      <p className="absolute font-['Cormorant_Garamond:SemiBold',sans-serif] h-[40px] leading-none left-[26px] text-[#f5dc67] text-[42px] top-[26px] w-[90px]">03</p>
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] h-[40px] leading-[1.3] left-[26px] text-[#fef8f3] text-[17px] top-[104px] w-[320px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Campaign touchpoints
      </p>
    </div>
  );
}

function ButtonBackToTheBeginning() {
  return (
    <div className="absolute bg-[#6a4b9b] h-[56px] left-[1090px] overflow-clip rounded-[28px] top-[716px] w-[238px]" data-name="Button / Back to the beginning">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[36px] leading-[normal] left-[24px] text-[#fef8f3] text-[15px] top-[18px] w-[190px] whitespace-pre-wrap" style={{ fontVariationSettings: '"opsz" 14' }}>{`Back to beginning  ↑`}</p>
    </div>
  );
}

export default function SectionOutcome() {
  return (
    <div className="bg-[#f9dc67] relative size-full" data-name="Section / Outcome">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[40px] leading-[1.2] left-[112px] text-[#6a4b9b] text-[12px] top-[78px] tracking-[1.44px] w-[180px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        08 / OUTCOME
      </p>
      <div className="[word-break:break-word] absolute font-['Cormorant_Garamond:SemiBold',sans-serif] font-semibold h-[40px] leading-[0] left-[112px] text-[#2d1b3c] text-[68px] top-[126px] w-[650px]">
        <p className="leading-[0.98] mb-0">Rewarding good habits</p>
        <p className="leading-[0.98]">with good design.</p>
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[40px] leading-[1.55] left-[812px] text-[#4f3a56] text-[19px] top-[160px] w-[500px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The final result is a complete, expandable brand identity: a memorable mark, a coherent five-product packaging family and applications that hold together from shelf to street.
      </p>
      <OutcomeMetricMascotLedIdentity />
      <OutcomeMetricRecipeVariants />
      <OutcomeMetricCampaignTouchpoints />
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[36px] leading-[normal] left-[112px] text-[#6a4b9b] text-[11px] top-[698px] tracking-[1.32px] w-[200px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        SKILLS SHOWN
      </p>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[36px] leading-[normal] left-[112px] text-[#2d1b3c] text-[17px] top-[736px] w-[760px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Concept development · Brand systems · Packaging design · Photoshop compositing
      </p>
      <ButtonBackToTheBeginning />
    </div>
  );
}