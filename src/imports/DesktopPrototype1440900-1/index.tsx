import imgImageFinalLogoFit from "./0c0a215899a4e3f64c03a6a626c4e6720116d595.png";
import imgImageFacebookAnnouncementFit from "./86e5ba116c7de7d315bec92c9d24f52698128afa.png";
import imgImageGoogleFormsResultFit from "./1f89975776a2f0433874a036bc7e48de021c92f8.png";
import imgDownloadRemovebgPreview1 from "./870b53109256f3f0f91e0ecd5a0ab462abbf77d4.png";

function ChipProcreateLogoDesign() {
  return (
    <div className="bg-[#ddf3fb] content-stretch flex items-start overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-name="Chip / PROCREATE · LOGO DESIGN">
      <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[11px] leading-none relative shrink-0 text-[#1d2630] text-[11px] tracking-[0.88px] w-[174px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        PROCREATE · LOGO DESIGN
      </p>
    </div>
  );
}

function Chip1Month() {
  return (
    <div className="bg-[#ddf3fb] content-stretch flex items-start overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-name="Chip / 1 MONTH">
      <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[#1d2630] text-[11px] tracking-[0.77px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        1 MONTH
      </p>
    </div>
  );
}

function Chip30Entries() {
  return (
    <div className="bg-[#fbe8ef] content-stretch flex items-start overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-name="Chip / 30 ENTRIES">
      <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[#1d2630] text-[11px] tracking-[0.77px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        30 ENTRIES
      </p>
    </div>
  );
}

function Chip1stPlace() {
  return (
    <div className="bg-[#e8b638] content-stretch flex items-start overflow-clip px-[14px] py-[9px] relative rounded-[999px] shrink-0" data-name="Chip / 1ST PLACE">
      <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-none relative shrink-0 text-[#1d2630] text-[11px] tracking-[0.77px] whitespace-nowrap" style={{ fontVariationSettings: '"opsz" 14' }}>
        1ST PLACE
      </p>
    </div>
  );
}

function HeroMetadata() {
  return (
    <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0" data-name="Hero / Metadata">
      <Chip1Month />
      <Chip30Entries />
      <Chip1stPlace />
    </div>
  );
}

function HeroCopy() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-[560px]" data-name="Hero / Copy">
      <ChipProcreateLogoDesign />
      <div className="[word-break:break-word] font-['Space_Grotesk:Bold',sans-serif] font-bold h-[184px] leading-[0] relative shrink-0 text-[#1d2630] text-[96px] w-[560px]">
        <p className="leading-[0.96] mb-0">IMET</p>
        <p className="leading-[0.96]">Games</p>
      </div>
      <p className="[word-break:break-word] font-['DM_Sans:Regular',sans-serif] font-normal h-[132px] leading-[1.38] relative shrink-0 text-[#1d2630] text-[24px] w-[520px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        An award-winning identity for an Erasmus+ learning project where mathematics, computer science and play meet.
      </p>
      <HeroMetadata />
    </div>
  );
}

function HeroFinalMarkCard() {
  return (
    <div className="bg-white h-[620px] relative rounded-[30px] shrink-0 w-[600px]" data-name="Hero / Final mark card">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[40px] leading-none left-[36px] text-[#1d2630] text-[11px] top-[36px] tracking-[1.32px] w-[240px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          OFFICIAL PROJECT MARK
        </p>
        <div className="absolute h-[500px] left-[36px] pointer-events-none rounded-[22px] top-[84px] w-[528px]" data-name="Image / Final logo · FIT">
          <img alt="" className="absolute inset-0 max-w-none object-contain rounded-[22px] size-full" src={imgImageFinalLogoFit} />
          <div aria-hidden className="absolute border border-[#ddf3fb] border-solid inset-0 rounded-[22px]" />
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#ddf3fb] border-solid inset-0 pointer-events-none rounded-[30px] shadow-[0px_18px_42px_0px_rgba(28,38,48,0.12)]" />
    </div>
  );
}

function HeroMainRow() {
  return (
    <div className="absolute content-stretch flex gap-[88px] h-[620px] items-center left-[96px] overflow-clip top-[150px] w-[1248px]" data-name="Hero / Main row">
      <HeroCopy />
      <HeroFinalMarkCard />
    </div>
  );
}

function HeroEditorialNote() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex h-[90px] items-center justify-between left-[96px] overflow-clip text-[#1d2630] top-[860px] w-[1248px]" data-name="Hero / Editorial note">
      <p className="font-['Space_Grotesk:Medium',sans-serif] font-medium h-[80px] leading-[1.35] relative shrink-0 text-[28px] w-[860px]">How can one friendly symbol make abstract thinking feel open, human and fun?</p>
      <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[11px] leading-none relative shrink-0 text-[11px] text-right tracking-[1.32px] w-[260px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        01 — 04 / IDEA TO OUTCOME
      </p>
    </div>
  );
}

function SectionHero() {
  return (
    <div className="bg-[#f8f5ef] h-[1100px] overflow-clip relative shrink-0 w-full" data-name="Section / Hero">
      <HeroMainRow />
      <HeroEditorialNote />
    </div>
  );
}

function Chip01Overview() {
  return (
    <div className="absolute bg-[#ddf3fb] content-stretch flex items-start left-0 overflow-clip px-[14px] py-[8px] rounded-[999px] top-0" data-name="Chip / 01 · OVERVIEW">
      <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[11px] leading-none relative shrink-0 text-[#1d2630] text-[11px] tracking-[1.1px] w-[96px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        01 · OVERVIEW
      </p>
    </div>
  );
}

function OverviewSectionHeading() {
  return (
    <div className="absolute h-[190px] left-[96px] overflow-clip top-[110px] w-[1248px]" data-name="Overview / Section heading">
      <Chip01Overview />
      <div className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[136px] leading-[0] left-0 text-[#1d2630] text-[56px] top-[48px] w-[760px]">
        <p className="leading-[1.04] mb-0">A visual bridge between</p>
        <p className="leading-[1.04]">logic and imagination.</p>
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[112px] leading-[1.45] left-[858px] text-[#1d2630] text-[20px] top-0 w-[390px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The brief asked for a memorable mark that could unite mathematics, computer science and game-based learning across an international school partnership.
      </p>
    </div>
  );
}

function OverviewCardChallenge() {
  return (
    <div className="bg-[#ddf3fb] h-[280px] overflow-clip relative rounded-[24px] shrink-0 w-[612px]" data-name="Overview card / Challenge">
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[32px] text-[11px] top-[32px] tracking-[1.32px] w-[540px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        THE CHALLENGE
      </p>
      <div className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[84px] leading-[0] left-[32px] text-[34px] top-[72px] w-[540px]">
        <p className="leading-[1.08] mb-0">Make complex subjects</p>
        <p className="leading-[1.08]">feel approachable.</p>
      </div>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[78px] leading-[1.45] left-[32px] text-[18px] top-[174px] w-[540px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The identity needed to communicate learning and technology without becoming cold, technical or difficult to remember.
      </p>
    </div>
  );
}

function OverviewCardApproach() {
  return (
    <div className="bg-[#fbe8ef] h-[280px] overflow-clip relative rounded-[24px] shrink-0 w-[612px]" data-name="Overview card / Approach">
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[32px] text-[11px] top-[32px] tracking-[1.32px] w-[540px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        THE APPROACH
      </p>
      <div className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[84px] leading-[0] left-[32px] text-[34px] top-[72px] w-[540px]">
        <p className="leading-[1.08] mb-0">Translate systems into</p>
        <p className="leading-[1.08]">a friendly character.</p>
      </div>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[78px] leading-[1.45] left-[32px] text-[18px] top-[174px] w-[540px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        A human face makes the concept welcoming, while the open head reveals the subjects and systems that power the learning experience.
      </p>
    </div>
  );
}

function OverviewChallengeAndApproach() {
  return (
    <div className="[word-break:break-word] absolute content-stretch flex gap-[24px] h-[280px] items-start left-[96px] overflow-clip text-[#1d2630] top-[360px] w-[1248px]" data-name="Overview / Challenge and approach">
      <OverviewCardChallenge />
      <OverviewCardApproach />
    </div>
  );
}

function FactRole() {
  return (
    <div className="bg-white h-[150px] relative rounded-[20px] shrink-0 w-[300px]" data-name="Fact / ROLE">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#19a8de] h-[4px] left-[24px] rounded-[999px] top-[22px] w-[252px]" data-name="Accent" />
        <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[94px] leading-[0] left-[24px] text-[#1d2630] text-[0px] top-[42px] w-[252px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[26px] mb-0 text-[10px]" style={{ fontVariationSettings: '"opsz" 14' }}>
            ROLE
          </p>
          <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[26px] mb-0 text-[22px]">{`Concept & illustration`}</p>
          <p className="leading-[26px] text-[14px]">From idea to final mark</p>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#ddf3fb] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function FactTool() {
  return (
    <div className="bg-white h-[150px] relative rounded-[20px] shrink-0 w-[300px]" data-name="Fact / TOOL">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#f2a6c1] h-[4px] left-[24px] rounded-[999px] top-[22px] w-[252px]" data-name="Accent" />
        <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[94px] leading-[0] left-[24px] text-[#1d2630] text-[0px] top-[42px] w-[252px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[26px] mb-0 text-[10px]" style={{ fontVariationSettings: '"opsz" 14' }}>
            TOOL
          </p>
          <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[26px] mb-0 text-[22px]">Procreate</p>
          <p className="leading-[26px] text-[14px]">Layer-based digital drawing</p>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#ddf3fb] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function FactDuration() {
  return (
    <div className="bg-white h-[150px] relative rounded-[20px] shrink-0 w-[300px]" data-name="Fact / DURATION">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#e8b638] h-[4px] left-[24px] rounded-[999px] top-[22px] w-[252px]" data-name="Accent" />
        <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[94px] leading-[0] left-[24px] text-[#1d2630] text-[0px] top-[42px] w-[252px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[26px] mb-0 text-[10px]" style={{ fontVariationSettings: '"opsz" 14' }}>
            DURATION
          </p>
          <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[26px] mb-0 text-[22px]">≈ 1 month</p>
          <p className="leading-[26px] text-[14px]">Exploration, refinement, entry</p>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#ddf3fb] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function FactContext() {
  return (
    <div className="bg-white h-[150px] relative rounded-[20px] shrink-0 w-[300px]" data-name="Fact / CONTEXT">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="absolute bg-[#f2b2a5] h-[4px] left-[24px] rounded-[999px] top-[22px] w-[252px]" data-name="Accent" />
        <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[94px] leading-[0] left-[24px] text-[#1d2630] text-[0px] top-[42px] w-[252px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[26px] mb-0 text-[10px]" style={{ fontVariationSettings: '"opsz" 14' }}>
            CONTEXT
          </p>
          <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[26px] mb-0 text-[22px]">Erasmus+</p>
          <p className="leading-[26px] text-[14px]">IMET Games identity contest</p>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#ddf3fb] border-solid inset-0 pointer-events-none rounded-[20px]" />
    </div>
  );
}

function OverviewFacts() {
  return (
    <div className="absolute content-stretch flex gap-[16px] h-[150px] items-start left-[96px] overflow-clip top-[748px] w-[1248px]" data-name="Overview / Facts">
      <FactRole />
      <FactTool />
      <FactDuration />
      <FactContext />
    </div>
  );
}

function SectionOverview() {
  return (
    <div className="bg-white h-[980px] overflow-clip relative shrink-0 w-full" data-name="Section / Overview">
      <OverviewSectionHeading />
      <OverviewChallengeAndApproach />
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[96px] text-[#1d2630] text-[11px] top-[700px] tracking-[1.32px] w-[220px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        PROJECT SNAPSHOT
      </p>
      <OverviewFacts />
    </div>
  );
}

function Chip02Concept() {
  return (
    <div className="absolute bg-[#f2a6c1] content-stretch flex items-start left-0 overflow-clip px-[14px] py-[8px] rounded-[999px] top-0" data-name="Chip / 02 · CONCEPT">
      <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[11px] leading-none relative shrink-0 text-[#1d2630] text-[11px] tracking-[1.1px] w-[88px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        02 · CONCEPT
      </p>
    </div>
  );
}

function ConceptSectionHeading() {
  return (
    <div className="absolute h-[180px] left-[96px] overflow-clip top-[90px] w-[1248px]" data-name="Concept / Section heading">
      <Chip02Concept />
      <div className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[136px] leading-[0] left-0 text-[#1d2630] text-[56px] top-[48px] w-[760px]">
        <p className="leading-[1.04] mb-0">One open mind,</p>
        <p className="leading-[1.04]">four visual ideas.</p>
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[88px] leading-[1.45] left-[858px] text-[#1d2630] text-[20px] top-0 w-[390px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The final mark combines human warmth with the visual language of learning, systems and problem-solving.
      </p>
    </div>
  );
}

function ConceptCentralMark() {
  return (
    <div className="absolute bg-white h-[680px] left-[460px] overflow-clip rounded-[28px] shadow-[0px_14px_36px_0px_rgba(28,38,48,0.1)] top-[310px] w-[520px]" data-name="Concept / Central mark">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[32px] text-[#1d2630] text-[11px] top-[30px] tracking-[1.32px] w-[300px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        THE IDEA IN ONE FRAME
      </p>
      <div className="absolute h-[490px] left-[32px] rounded-[18px] top-[76px] w-[456px]" data-name="Image / Final logo · Anatomy">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[18px] size-full" src={imgImageFinalLogoFit} />
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[52px] leading-[1.45] left-[260px] text-[#1d2630] text-[17px] text-center top-[602px] w-[456px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        A person thinking, solving and inviting participation.
      </p>
    </div>
  );
}

function AnatomyHumanFace() {
  return (
    <div className="absolute bg-white border border-[#19a8de] border-solid h-[240px] left-[96px] overflow-clip rounded-[22px] top-[360px] w-[330px]" data-name="Anatomy / HUMAN FACE">
      <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[190px] leading-[0] left-[27px] text-[#1d2630] text-[0px] top-[23px] w-[274px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[27px] mb-0 text-[#19a8de] text-[36px]">01</p>
        <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[27px] mb-0 text-[11px] tracking-[1.21px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          HUMAN FACE
        </p>
        <p className="leading-[27px] text-[16px]">An expressive character turns an academic theme into something approachable and memorable.</p>
      </div>
    </div>
  );
}

function AnatomyBrainNumerals() {
  return (
    <div className="absolute bg-white border border-[#f2a6c1] border-solid h-[240px] left-[96px] overflow-clip rounded-[22px] top-[670px] w-[330px]" data-name="Anatomy / BRAIN + NUMERALS">
      <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[190px] leading-[0] left-[27px] text-[#1d2630] text-[0px] top-[23px] w-[274px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[27px] mb-0 text-[#f2a6c1] text-[36px]">02</p>
        <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[27px] mb-0 text-[11px] tracking-[1.21px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          BRAIN + NUMERALS
        </p>
        <p className="leading-[27px] text-[16px]">The open head visualises active learning, while the numbers anchor the mathematical idea.</p>
      </div>
    </div>
  );
}

function AnatomyGear() {
  return (
    <div className="absolute bg-white border border-[#e8b638] border-solid h-[240px] left-[1014px] overflow-clip rounded-[22px] top-[360px] w-[330px]" data-name="Anatomy / GEAR">
      <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[190px] leading-[0] left-[27px] text-[#1d2630] text-[0px] top-[23px] w-[274px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[27px] mb-0 text-[#e8b638] text-[36px]">03</p>
        <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[27px] mb-0 text-[11px] tracking-[1.21px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          GEAR
        </p>
        <p className="leading-[27px] text-[16px]">The cog introduces systems, structure and the problem-solving logic of computer science.</p>
      </div>
    </div>
  );
}

function AnatomyCircuitPath() {
  return (
    <div className="absolute bg-white border border-[#f2b2a5] border-solid h-[240px] left-[1014px] overflow-clip rounded-[22px] top-[670px] w-[330px]" data-name="Anatomy / CIRCUIT PATH">
      <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[190px] leading-[0] left-[27px] text-[#1d2630] text-[0px] top-[23px] w-[274px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[27px] mb-0 text-[#f2b2a5] text-[36px]">04</p>
        <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[27px] mb-0 text-[11px] tracking-[1.21px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          CIRCUIT PATH
        </p>
        <p className="leading-[27px] text-[16px]">The branching line connects the mind to technology, code and digital exploration.</p>
      </div>
    </div>
  );
}

function SectionConceptAnatomy() {
  return (
    <div className="bg-[#ddf3fb] h-[1100px] overflow-clip relative shrink-0 w-full" data-name="Section / Concept anatomy">
      <ConceptSectionHeading />
      <ConceptCentralMark />
      <AnatomyHumanFace />
      <AnatomyBrainNumerals />
      <AnatomyGear />
      <AnatomyCircuitPath />
    </div>
  );
}

function Chip03Process() {
  return (
    <div className="absolute bg-[#e8b638] content-stretch flex items-start left-0 overflow-clip px-[14px] py-[8px] rounded-[999px] top-0" data-name="Chip / 03 · PROCESS">
      <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[11px] leading-none relative shrink-0 text-[#1d2630] text-[11px] tracking-[1.1px] w-[88px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        03 · PROCESS
      </p>
    </div>
  );
}

function ProcessSectionHeading() {
  return (
    <div className="absolute h-[180px] left-[96px] overflow-clip top-[90px] w-[1248px]" data-name="Process / Section heading">
      <Chip03Process />
      <div className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[136px] leading-[0] left-0 text-[#1d2630] text-[56px] top-[48px] w-[760px]">
        <p className="leading-[1.04] mb-0">From a broad theme</p>
        <p className="leading-[1.04]">to one clear character.</p>
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[116px] leading-[1.45] left-[858px] text-[#1d2630] text-[20px] top-0 w-[390px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The development focused on meaning before decoration: identify the essential ideas, merge them, then refine the drawing until the silhouette reads instantly.
      </p>
    </div>
  );
}

function Stage01Decode() {
  return (
    <div className="bg-white h-[48px] relative rounded-[999px] shrink-0 w-[300px]" data-name="Stage / 01 · DECODE">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[24px] text-[#1d2630] text-[11px] top-[18px] tracking-[1.21px] w-[252px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          01 · DECODE
        </p>
      </div>
      <div aria-hidden className="absolute border border-[#ddf3fb] border-solid inset-0 pointer-events-none rounded-[999px]" />
    </div>
  );
}

function Stage02Connect() {
  return (
    <div className="bg-white h-[48px] relative rounded-[999px] shrink-0 w-[300px]" data-name="Stage / 02 · CONNECT">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[24px] text-[#1d2630] text-[11px] top-[18px] tracking-[1.21px] w-[252px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          02 · CONNECT
        </p>
      </div>
      <div aria-hidden className="absolute border border-[#ddf3fb] border-solid inset-0 pointer-events-none rounded-[999px]" />
    </div>
  );
}

function Stage03Draw() {
  return (
    <div className="bg-white h-[48px] relative rounded-[999px] shrink-0 w-[300px]" data-name="Stage / 03 · DRAW">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[24px] text-[#1d2630] text-[11px] top-[18px] tracking-[1.21px] w-[252px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          03 · DRAW
        </p>
      </div>
      <div aria-hidden className="absolute border border-[#ddf3fb] border-solid inset-0 pointer-events-none rounded-[999px]" />
    </div>
  );
}

function Stage04Refine() {
  return (
    <div className="bg-white h-[48px] relative rounded-[999px] shrink-0 w-[300px]" data-name="Stage / 04 · REFINE">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[24px] text-[#1d2630] text-[11px] top-[18px] tracking-[1.21px] w-[252px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          04 · REFINE
        </p>
      </div>
      <div aria-hidden className="absolute border border-[#ddf3fb] border-solid inset-0 pointer-events-none rounded-[999px]" />
    </div>
  );
}

function ProcessStageStrip() {
  return (
    <div className="absolute content-stretch flex gap-[16px] h-[48px] items-start left-[96px] overflow-clip top-[320px] w-[1248px]" data-name="Process / Stage strip">
      <Stage01Decode />
      <Stage02Connect />
      <Stage03Draw />
      <Stage04Refine />
    </div>
  );
}

function ProcessCardDecodeTheBrief() {
  return (
    <div className="bg-white h-[260px] overflow-clip relative rounded-[22px] shrink-0 w-[614px]" data-name="Process card / Decode the brief">
      <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[208px] leading-[0] left-[32px] text-[#1d2630] text-[0px] top-[26px] w-[550px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[31px] mb-0 text-[#19a8de] text-[36px]">01</p>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[31px] mb-0 text-[24px]">Decode the brief</p>
        <p className="leading-[31px] mb-0 text-[16px]">Map the non-negotiable ideas: mathematics, informatics, play and international collaboration.</p>
        <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[31px] text-[11px] tracking-[1.1px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          OUTPUT · Symbol checklist
        </p>
      </div>
    </div>
  );
}

function ProcessCardBuildAMetaphor() {
  return (
    <div className="bg-white h-[260px] overflow-clip relative rounded-[22px] shrink-0 w-[614px]" data-name="Process card / Build a metaphor">
      <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[208px] leading-[0] left-[32px] text-[#1d2630] text-[0px] top-[26px] w-[550px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[31px] mb-0 text-[#f2a6c1] text-[36px]">02</p>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[31px] mb-0 text-[24px]">Build a metaphor</p>
        <p className="leading-[31px] mb-0 text-[16px]">Instead of arranging separate icons, bring them together inside one open, active mind.</p>
        <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[31px] text-[11px] tracking-[1.1px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          OUTPUT · Unified concept
        </p>
      </div>
    </div>
  );
}

function ProcessRow() {
  return (
    <div className="absolute content-stretch flex gap-[20px] h-[260px] items-start left-[96px] overflow-clip top-[430px] w-[1248px]" data-name="Process / Row 01">
      <ProcessCardDecodeTheBrief />
      <ProcessCardBuildAMetaphor />
    </div>
  );
}

function ProcessCardDrawInProcreate() {
  return (
    <div className="bg-white h-[260px] overflow-clip relative rounded-[22px] shrink-0 w-[614px]" data-name="Process card / Draw in Procreate">
      <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[208px] leading-[0] left-[32px] text-[#1d2630] text-[0px] top-[26px] w-[550px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[31px] mb-0 text-[#e8b638] text-[36px]">03</p>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[31px] mb-0 text-[24px]">Draw in Procreate</p>
        <p className="leading-[31px] mb-0 text-[16px]">Work in layers, define clean black contours and balance the bright colours without losing hierarchy.</p>
        <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[31px] text-[11px] tracking-[1.1px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          OUTPUT · Readable silhouette
        </p>
      </div>
    </div>
  );
}

function ProcessCardRefineForSelection() {
  return (
    <div className="bg-white h-[260px] overflow-clip relative rounded-[22px] shrink-0 w-[614px]" data-name="Process card / Refine for selection">
      <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[208px] leading-[0] left-[32px] text-[#1d2630] text-[0px] top-[26px] w-[550px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[31px] mb-0 text-[#f2b2a5] text-[36px]">04</p>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[31px] mb-0 text-[24px]">Refine for selection</p>
        <p className="leading-[31px] mb-0 text-[16px]">Simplify competing details, strengthen contrast and present the final mark clearly for voting.</p>
        <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[31px] text-[11px] tracking-[1.1px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          OUTPUT · Competition-ready artwork
        </p>
      </div>
    </div>
  );
}

function ProcessRow1() {
  return (
    <div className="absolute content-stretch flex gap-[20px] h-[260px] items-start left-[96px] overflow-clip top-[710px] w-[1248px]" data-name="Process / Row 02">
      <ProcessCardDrawInProcreate />
      <ProcessCardRefineForSelection />
    </div>
  );
}

function SectionProcess() {
  return (
    <div className="bg-[#f8f5ef] h-[1050px] overflow-clip relative shrink-0 w-full" data-name="Section / Process">
      <ProcessSectionHeading />
      <ProcessStageStrip />
      <ProcessRow />
      <ProcessRow1 />
    </div>
  );
}

function Chip04FinalMark() {
  return (
    <div className="absolute bg-[#fbe8ef] content-stretch flex items-start left-0 overflow-clip px-[14px] py-[8px] rounded-[999px] top-0" data-name="Chip / 04 · FINAL MARK">
      <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[11px] leading-none relative shrink-0 text-[#1d2630] text-[11px] tracking-[1.1px] w-[106px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        04 · FINAL MARK
      </p>
    </div>
  );
}

function FinalMarkSectionHeading() {
  return (
    <div className="absolute h-[180px] left-[96px] overflow-clip top-[90px] w-[1248px]" data-name="Final mark / Section heading">
      <Chip04FinalMark />
      <div className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[136px] leading-[0] left-0 text-[#1d2630] text-[56px] top-[48px] w-[760px]">
        <p className="leading-[1.04] mb-0">A symbol that explains</p>
        <p className="leading-[1.04]">itself in seconds.</p>
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[92px] leading-[1.45] left-[858px] text-[#1d2630] text-[20px] top-0 w-[390px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Friendly enough for students, specific enough for the brief and simple enough to remain recognisable across formats.
      </p>
    </div>
  );
}

function FinalMarkRationaleShowcase() {
  return (
    <div className="[word-break:break-word] absolute bg-[#fbe8ef] h-[540px] left-[96px] overflow-clip rounded-[28px] top-[320px] w-[1248px]" data-name="Final mark / Rationale showcase">
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[620px] text-[#1d2630] text-[11px] top-[70px] tracking-[1.32px] w-[360px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        WHY THIS DIRECTION WORKED
      </p>
      <div className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[104px] leading-[0] left-[620px] text-[#1d2630] text-[40px] top-[118px] w-[540px]">
        <p className="leading-[1.08] mb-0">Clear idea. Warm tone.</p>
        <p className="leading-[1.08]">Distinctive silhouette.</p>
      </div>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[112px] leading-[1.48] left-[620px] text-[#1d2630] text-[19px] top-[252px] w-[540px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The logo does not ask the viewer to decode a collection of unrelated symbols. Every element lives inside one character, so the meaning arrives as a single memorable image.
      </p>
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[56px] leading-[1.4] left-[620px] text-[#19a8de] text-[18px] top-[408px] w-[540px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        “Learning becomes visible as an open, active mind.”
      </p>
    </div>
  );
}

function PrincipleFriendlyAtFirstGlance() {
  return (
    <div className="bg-white h-[130px] relative rounded-[18px] shrink-0 w-[405px]" data-name="Principle / FRIENDLY AT FIRST GLANCE">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[80px] leading-[0] left-[26px] text-[#1d2630] text-[0px] top-[25px] w-[353px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold mb-0 text-[11px] tracking-[0.88px]">
            <span className="leading-[25px] text-[#19a8de]" style={{ fontVariationSettings: '"opsz" 14' }}>
              01
            </span>
            <span className="leading-[25px]" style={{ fontVariationSettings: '"opsz" 14' }}>{` · FRIENDLY AT FIRST GLANCE`}</span>
          </p>
          <p className="leading-[25px] text-[14px]">The face creates an immediate emotional connection.</p>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#19a8de] border-solid inset-0 pointer-events-none rounded-[18px]" />
    </div>
  );
}

function PrincipleMeaningWithoutOverload() {
  return (
    <div className="bg-white h-[130px] relative rounded-[18px] shrink-0 w-[405px]" data-name="Principle / MEANING WITHOUT OVERLOAD">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[80px] leading-[0] left-[26px] text-[#1d2630] text-[0px] top-[25px] w-[353px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold mb-0 text-[11px] tracking-[0.88px]">
            <span className="leading-[25px] text-[#f2a6c1]" style={{ fontVariationSettings: '"opsz" 14' }}>
              02
            </span>
            <span className="leading-[25px]" style={{ fontVariationSettings: '"opsz" 14' }}>{` · MEANING WITHOUT OVERLOAD`}</span>
          </p>
          <p className="leading-[25px] text-[14px]">Four themes are organised inside one coherent shape.</p>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#f2a6c1] border-solid inset-0 pointer-events-none rounded-[18px]" />
    </div>
  );
}

function PrincipleReadyForManyFormats() {
  return (
    <div className="bg-white h-[130px] relative rounded-[18px] shrink-0 w-[405px]" data-name="Principle / READY FOR MANY FORMATS">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[80px] leading-[0] left-[26px] text-[#1d2630] text-[0px] top-[25px] w-[353px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold mb-0 text-[11px] tracking-[0.88px]">
            <span className="leading-[25px] text-[#e8b638]" style={{ fontVariationSettings: '"opsz" 14' }}>
              03
            </span>
            <span className="leading-[25px]" style={{ fontVariationSettings: '"opsz" 14' }}>{` · READY FOR MANY FORMATS`}</span>
          </p>
          <p className="leading-[25px] text-[14px]">The central silhouette remains easy to recognise.</p>
        </div>
      </div>
      <div aria-hidden className="absolute border border-[#e8b638] border-solid inset-0 pointer-events-none rounded-[18px]" />
    </div>
  );
}

function FinalMarkPrinciples() {
  return (
    <div className="absolute content-stretch flex gap-[16px] h-[130px] items-start left-[96px] overflow-clip top-[900px] w-[1248px]" data-name="Final mark / Principles">
      <PrincipleFriendlyAtFirstGlance />
      <PrincipleMeaningWithoutOverload />
      <PrincipleReadyForManyFormats />
    </div>
  );
}

function SectionFinalMark() {
  return (
    <div className="bg-white h-[1100px] overflow-clip relative shrink-0 w-full" data-name="Section / Final mark">
      <FinalMarkSectionHeading />
      <FinalMarkRationaleShowcase />
      <FinalMarkPrinciples />
    </div>
  );
}

function Chip05Applications() {
  return (
    <div className="absolute bg-[#e8b638] content-stretch flex items-start left-0 overflow-clip px-[14px] py-[8px] rounded-[999px] top-0" data-name="Chip / 05 · APPLICATIONS">
      <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[11px] leading-none relative shrink-0 text-[#1c2630] text-[11px] tracking-[1.1px] w-[122px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        05 · APPLICATIONS
      </p>
    </div>
  );
}

function ApplicationsSectionHeading() {
  return (
    <div className="absolute h-[190px] left-[96px] overflow-clip top-[100px] w-[1248px]" data-name="Applications / Section heading">
      <Chip05Applications />
      <div className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[136px] leading-[0] left-0 text-[56px] text-white top-[48px] w-[760px]">
        <p className="leading-[1.04] mb-0">Designed to live</p>
        <p className="leading-[1.04]">beyond the vote.</p>
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[98px] leading-[1.45] left-[858px] text-[20px] text-[rgba(255,255,255,0.72)] top-0 w-[390px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The mark is tested in realistic educational touchpoints where a friendly, memorable identity can support the project experience.
      </p>
    </div>
  );
}

function PosterArtwork() {
  return (
    <div className="absolute bg-[#f8f5ef] h-[540px] left-[64px] overflow-clip rounded-[4px] shadow-[0px_18px_32px_0px_rgba(0,0,0,0.35)] top-[54px] w-[650px]" data-name="Poster / Artwork">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[286px] text-[#1d2630] text-[10px] top-[52px] tracking-[1.3px] w-[320px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        ERASMUS+ LEARNING LAB
      </p>
      <div className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[124px] leading-[0] left-[282px] text-[#1d2630] text-[64px] top-[86px] w-[320px]">
        <p className="leading-[0.92] mb-0">IMET</p>
        <p className="leading-[0.92]">GAMES</p>
      </div>
      <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[52px] leading-[0] left-[36px] text-[#1d2630] text-[14px] top-[304px] w-[560px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="leading-[1.55] mb-0">MATHEMATICS × COMPUTER SCIENCE × PLAY</p>
        <p className="leading-[1.55]">BULGARIA · ROMANIA · TURKEY · SPAIN</p>
      </div>
      <div className="absolute bg-[#19a8de] h-[18px] left-[36px] rounded-[999px] top-[402px] w-[270px]" data-name="Accent / 1" />
      <div className="absolute bg-[#f2a6c1] h-[18px] left-[36px] rounded-[999px] top-[432px] w-[190px]" data-name="Accent / 2" />
      <div className="absolute bg-[#e8b638] h-[18px] left-[36px] rounded-[999px] top-[462px] w-[120px]" data-name="Accent / 3" />
    </div>
  );
}

function MockupWorkshopPoster() {
  return (
    <div className="absolute bg-[#26303d] border border-[rgba(255,255,255,0.12)] border-solid h-[650px] left-[96px] overflow-clip rounded-[28px] top-[360px] w-[780px]" data-name="Mockup / Workshop poster">
      <PosterArtwork />
    </div>
  );
}

function BadgeCard() {
  return (
    <div className="absolute bg-white h-[500px] left-[46px] overflow-clip rounded-[24px] shadow-[0px_20px_34px_0px_rgba(0,0,0,0.35)] top-[111px] w-[350px]" data-name="Badge / Card">
      <div className="absolute bg-[#f2a6c1] h-[18px] left-0 top-0 w-[350px]" data-name="Badge / Accent" />
      <div className="absolute h-[160px] left-[90px] top-[42px] w-[170px]" data-name="Logo / Exact / Badge">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImageFinalLogoFit} />
      </div>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[70px] leading-[0] left-[175px] text-[#1d2630] text-[28px] text-center top-[230px] w-[286px]">
        <p className="leading-[1.05] mb-0">VENILINA</p>
        <p className="leading-[1.05]">GEORGIEVA</p>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[175px] text-[#1d2630] text-[10px] text-center top-[320px] tracking-[1.2px] w-[286px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        DESIGNER · PARTICIPANT
      </p>
      <div className="-translate-x-1/2 [word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[44px] leading-[0] left-[175px] text-[#1d2630] text-[12px] text-center top-[390px] w-[286px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="leading-[1.55] mb-0">BULGARIA · ROMANIA · TURKEY · SPAIN</p>
        <p className="leading-[1.55]">IMET GAMES · 2023</p>
      </div>
    </div>
  );
}

function MockupEventBadge() {
  return (
    <div className="absolute bg-[#26303d] border border-[rgba(255,255,255,0.12)] border-solid h-[650px] left-[900px] overflow-clip rounded-[28px] top-[360px] w-[444px]" data-name="Mockup / Event badge">
      <div className="absolute bg-[#19a8de] h-[180px] left-[175px] rounded-[20px] top-[-41px] w-[92px]" data-name="Lanyard / Strap" />
      <div className="absolute bg-[#e8b638] h-[38px] left-[192px] rounded-[12px] top-[91px] w-[58px]" data-name="Lanyard / Clip" />
      <BadgeCard />
    </div>
  );
}

function GameCardLogic() {
  return (
    <div className="absolute bg-white border-2 border-[#19a8de] border-solid h-[420px] left-[27px] overflow-clip rounded-[22px] top-[131px] w-[172px]" data-name="Game card / LOGIC">
      <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[340px] leading-[0] left-[20px] text-[#1d2630] text-[0px] top-[30px] w-[128px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[30px] mb-0 text-[#19a8de] text-[40px]">01</p>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[30px] mb-0 text-[22px]">LOGIC</p>
        <p className="leading-[30px] mb-0 text-[14px]">Spot the pattern</p>
        <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[30px] text-[10px] tracking-[0.9px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          IMET GAMES
        </p>
      </div>
    </div>
  );
}

function GameCardCode() {
  return (
    <div className="absolute bg-white border-2 border-[#f2a6c1] border-solid h-[420px] left-[213px] overflow-clip rounded-[22px] top-[131px] w-[172px]" data-name="Game card / CODE">
      <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[340px] leading-[0] left-[20px] text-[#1d2630] text-[0px] top-[30px] w-[128px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[30px] mb-0 text-[#f2a6c1] text-[40px]">02</p>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[30px] mb-0 text-[22px]">CODE</p>
        <p className="leading-[30px] mb-0 text-[14px]">Build the sequence</p>
        <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[30px] text-[10px] tracking-[0.9px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          IMET GAMES
        </p>
      </div>
    </div>
  );
}

function GameCardMaths() {
  return (
    <div className="absolute bg-white border-2 border-[#e8b638] border-solid h-[420px] left-[399px] overflow-clip rounded-[22px] top-[131px] w-[172px]" data-name="Game card / MATHS">
      <div className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[340px] leading-[0] left-[20px] text-[#1d2630] text-[0px] top-[30px] w-[128px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[30px] mb-0 text-[#e8b638] text-[40px]">03</p>
        <p className="font-['Space_Grotesk:Bold',sans-serif] font-bold leading-[30px] mb-0 text-[22px]">MATHS</p>
        <p className="leading-[30px] mb-0 text-[14px]">Solve the move</p>
        <p className="font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[30px] text-[10px] tracking-[0.9px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          IMET GAMES
        </p>
      </div>
    </div>
  );
}

function MockupLearningGameCards() {
  return (
    <div className="absolute bg-[#26303d] border border-[rgba(255,255,255,0.12)] border-solid h-[620px] left-[96px] overflow-clip rounded-[28px] top-[1120px] w-[612px]" data-name="Mockup / Learning game cards">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[27px] text-[11px] text-white top-[27px] tracking-[1.32px] w-[270px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        LEARNING THROUGH PLAY
      </p>
      <GameCardLogic />
      <GameCardCode />
      <GameCardMaths />
    </div>
  );
}

function CtaExploreTheGames() {
  return (
    <div className="absolute bg-[#e8b638] content-stretch flex gap-[10px] items-center justify-center left-[322px] overflow-clip px-[22px] py-[19px] rounded-[999px] top-[329px]" data-name="CTA / Explore the games">
      <a className="[word-break:break-word] block font-['DM_Sans:SemiBold',sans-serif] font-semibold leading-[0] relative shrink-0 text-[#1d2630] text-[10px] tracking-[0.8px] whitespace-nowrap" href="https://pgknma.com/media/uploads/2025/08/IMET-GAMES-MANUAL-BULGARIAN.pdf" style={{ fontVariationSettings: '"opsz" 14' }} target="_blank">
        <p className="[text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid leading-none underline whitespace-pre">{`EXPLORE THE GAMES  `}</p>
      </a>
      <div className="flex items-center justify-center relative shrink-0">
        <div className="-scale-y-100 flex-none rotate-180">
          <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[14px] leading-none relative text-[#1d2630] text-[11.667px] tracking-[0.9333px] w-[9.986px]" style={{ fontVariationSettings: '"opsz" 14' }}>
            →
          </p>
        </div>
      </div>
    </div>
  );
}

function DigitalBrowserCanvas() {
  return (
    <div className="absolute bg-gradient-to-r from-[#def2fa] h-[500px] left-[27px] overflow-clip rounded-[22px] to-[#f7d18c] top-[53px] via-[#fae8f0] via-[55%] w-[556px]" data-name="Digital / Browser canvas">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[34px] text-[#1d2630] text-[9px] top-[26px] tracking-[0.9px] w-[488px] whitespace-pre-wrap" style={{ fontVariationSettings: '"opsz" 14' }}>{`IMETGAMES.EU  •  ERASMUS+  •  2023`}</p>
      <div className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[195px] leading-[0] left-[246px] text-[#1d2630] text-[53.182px] top-[123px] w-[355.812px]">
        <p className="leading-[0.95] mb-0">THINK.</p>
        <p className="leading-[0.95] mb-0">PLAY.</p>
        <p className="leading-[0.95]">CONNECT.</p>
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[96px] leading-[1.45] left-[34px] text-[#1d2630] text-[15px] top-[319px] w-[245px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        An international learning project where mathematics, computer science and games meet.
      </p>
      <CtaExploreTheGames />
    </div>
  );
}

function MockupDigitalEventHeader() {
  return (
    <div className="absolute bg-[#26303d] border border-[rgba(255,255,255,0.12)] border-solid h-[620px] left-[732px] overflow-clip rounded-[28px] top-[1120px] w-[612px]" data-name="Mockup / Digital event header">
      <DigitalBrowserCanvas />
    </div>
  );
}

function SectionApplications() {
  return (
    <div className="bg-[#1d2630] h-[1950px] overflow-clip relative shrink-0 w-full" data-name="Section / Applications">
      <ApplicationsSectionHeading />
      <MockupWorkshopPoster />
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[96px] text-[11px] text-[rgba(255,255,255,0.75)] top-[1034px] tracking-[1.32px] w-[420px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        APPLICATION 01 / WORKSHOP POSTER
      </p>
      <MockupEventBadge />
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[900px] text-[11px] text-[rgba(255,255,255,0.75)] top-[1034px] tracking-[1.32px] w-[360px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        APPLICATION 02 / EVENT BADGE
      </p>
      <MockupLearningGameCards />
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[96px] text-[11px] text-[rgba(255,255,255,0.75)] top-[1770px] tracking-[1.32px] w-[420px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        APPLICATION 03 / EDUCATIONAL GAME CARDS
      </p>
      <MockupDigitalEventHeader />
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-none left-[732px] text-[11px] text-[rgba(255,255,255,0.75)] top-[1770px] tracking-[1.32px] w-[420px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        APPLICATION 04 / DIGITAL EVENT HEADER
      </p>
    </div>
  );
}

function Chip06VisualSystem() {
  return (
    <div className="absolute bg-white content-stretch flex items-start left-0 overflow-clip px-[14px] py-[8px] rounded-[999px] top-0" data-name="Chip / 06 · VISUAL SYSTEM">
      <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[11px] leading-none relative shrink-0 text-[#1d2630] text-[11px] tracking-[1.1px] w-[138px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        06 · VISUAL SYSTEM
      </p>
    </div>
  );
}

function SystemSectionHeading() {
  return (
    <div className="absolute h-[180px] left-[96px] overflow-clip top-[90px] w-[1248px]" data-name="System / Section heading">
      <Chip06VisualSystem />
      <div className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[136px] leading-[0] left-0 text-[#1d2630] text-[56px] top-[48px] w-[760px]">
        <p className="leading-[1.04] mb-0">Bright ideas,</p>
        <p className="leading-[1.04]">quietly organised.</p>
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[110px] leading-[1.45] left-[858px] text-[#1d2630] text-[20px] top-0 w-[390px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        A restrained interface lets the cheerful illustration lead. Saturated colours are reserved for hierarchy, recognition and moments of emphasis.
      </p>
    </div>
  );
}

function SwatchSky() {
  return (
    <div className="bg-[#19a8de] h-[200px] overflow-clip relative rounded-[22px] shrink-0 w-[238px]" data-name="Swatch / SKY">
      <div className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[44px] leading-[0] left-[22px] text-[#1c2630] text-[12px] top-[132px] tracking-[0.96px] w-[190px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="leading-[1.5] mb-0">SKY</p>
        <p className="leading-[1.5]">#19A8DE</p>
      </div>
    </div>
  );
}

function SwatchBlush() {
  return (
    <div className="bg-[#f2a6c1] h-[200px] overflow-clip relative rounded-[22px] shrink-0 w-[238px]" data-name="Swatch / BLUSH">
      <div className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[44px] leading-[0] left-[22px] text-[#1c2630] text-[12px] top-[132px] tracking-[0.96px] w-[190px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="leading-[1.5] mb-0">BLUSH</p>
        <p className="leading-[1.5]">#F2A6C1</p>
      </div>
    </div>
  );
}

function SwatchPeach() {
  return (
    <div className="bg-[#f2b2a5] h-[200px] overflow-clip relative rounded-[22px] shrink-0 w-[238px]" data-name="Swatch / PEACH">
      <div className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[44px] leading-[0] left-[22px] text-[#1d2630] text-[12px] top-[132px] tracking-[0.96px] w-[190px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="leading-[1.5] mb-0">PEACH</p>
        <p className="leading-[1.5]">#F2B2A5</p>
      </div>
    </div>
  );
}

function SwatchGold() {
  return (
    <div className="bg-[#e8b638] h-[200px] overflow-clip relative rounded-[22px] shrink-0 w-[238px]" data-name="Swatch / GOLD">
      <div className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[44px] leading-[0] left-[22px] text-[#1d2630] text-[12px] top-[132px] tracking-[0.96px] w-[190px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="leading-[1.5] mb-0">GOLD</p>
        <p className="leading-[1.5]">#E8B638</p>
      </div>
    </div>
  );
}

function SwatchInk() {
  return (
    <div className="bg-[#1d2630] h-[200px] overflow-clip relative rounded-[22px] shrink-0 w-[238px]" data-name="Swatch / INK">
      <div className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[44px] leading-[0] left-[22px] text-[12px] text-white top-[132px] tracking-[0.96px] w-[190px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        <p className="leading-[1.5] mb-0">INK</p>
        <p className="leading-[1.5]">#1D2630</p>
      </div>
    </div>
  );
}

function SystemPalette() {
  return (
    <div className="absolute content-stretch flex gap-[14px] h-[200px] items-start left-[96px] overflow-clip top-[330px] w-[1248px]" data-name="System / Palette">
      <SwatchSky />
      <SwatchBlush />
      <SwatchPeach />
      <SwatchGold />
      <SwatchInk />
    </div>
  );
}

function ColourBalanceBar() {
  return (
    <div className="absolute bg-[#f8f5ef] h-[50px] left-[469px] overflow-clip rounded-[14px] top-[54px] w-[250px]" data-name="Colour balance / Bar">
      <div className="absolute bg-[#f8f5ef] h-[50px] left-0 top-0 w-[90px]" data-name="Balance segment" />
      <div className="absolute bg-[#19a8de] h-[50px] left-[90px] top-0 w-[52px]" data-name="Balance segment" />
      <div className="absolute bg-[#f2a6c1] h-[50px] left-[142px] top-0 w-[42px]" data-name="Balance segment" />
      <div className="absolute bg-[#f2b2a5] h-[50px] left-[184px] top-0 w-[34px]" data-name="Balance segment" />
      <div className="absolute bg-[#e8b638] h-[50px] left-[218px] top-0 w-[32px]" data-name="Balance segment" />
    </div>
  );
}

function SystemColorBalance() {
  return (
    <div className="absolute bg-white border border-[#e7e1d9] border-solid h-[160px] left-[96px] overflow-clip rounded-[24px] top-[580px] w-[1248px]" data-name="System / Color balance">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[18px] leading-[1.4] left-[27px] text-[#1d2630] text-[11px] top-[27px] tracking-[1.32px] w-[220px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        COLOUR RHYTHM
      </p>
      <p className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[42px] leading-[1.4] left-[27px] text-[#1d2630] text-[27px] top-[53px] w-[405px]">Neutral first. Colour with purpose.</p>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[85px] leading-[1.4] left-[759px] text-[#1d2630] text-[17px] top-[36px] w-[446px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The warm canvas keeps the work calm; sky and blush signal curiosity, while peach and gold add human warmth and achievement.
      </p>
      <ColourBalanceBar />
    </div>
  );
}

function TypeCardDisplay() {
  return (
    <div className="absolute bg-[#1d2630] h-[230px] left-0 overflow-clip rounded-[24px] text-white top-0 w-[606px]" data-name="Type card / Display">
      <p className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[95px] left-[28px] text-[80px] top-[22px] w-[150px]">Aa</p>
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[22px] left-[215px] text-[12px] top-[40px] tracking-[1.2px] w-[350px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        SPACE GROTESK / BOLD
      </p>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[105px] left-[215px] text-[18px] top-[77px] w-[350px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Headlines with confident geometry — precise enough for technology, friendly enough for learning.
      </p>
    </div>
  );
}

function TypeCardBody() {
  return (
    <div className="absolute bg-white border border-[#e7e1d9] border-solid h-[230px] left-[642px] overflow-clip rounded-[24px] text-[#1d2630] top-0 w-[606px]" data-name="Type card / Body">
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[95px] left-[27px] text-[76px] top-[21px] w-[150px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Ag
      </p>
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[22px] left-[214px] text-[12px] top-[39px] tracking-[1.2px] w-[350px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        DM SANS / REGULAR
      </p>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[105px] left-[214px] text-[18px] top-[76px] w-[350px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Readable supporting text for project context, outcomes and the thinking behind the mark.
      </p>
    </div>
  );
}

function SystemTypography() {
  return (
    <div className="[word-break:break-word] absolute h-[230px] leading-[1.4] left-[96px] overflow-clip top-[790px] w-[1248px]" data-name="System / Typography">
      <TypeCardDisplay />
      <TypeCardBody />
    </div>
  );
}

function SectionVisualSystem() {
  return (
    <div className="bg-[#fbe8ef] h-[1100px] overflow-clip relative shrink-0 w-full" data-name="Section / Visual system">
      <SystemSectionHeading />
      <SystemPalette />
      <SystemColorBalance />
      <SystemTypography />
    </div>
  );
}

function Chip07Validation() {
  return (
    <div className="absolute bg-white h-[27px] left-[96px] overflow-clip rounded-[14px] top-[90px] w-[152px]" data-name="Chip / 07 · VALIDATION">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-[1.4] left-[14px] text-[#1d2630] text-[10px] top-[7px] tracking-[1px] w-[124px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        07 · VALIDATION
      </p>
    </div>
  );
}

function BadgeSchoolAnnouncement() {
  return (
    <div className="absolute bg-[#fbe8ef] h-[28px] left-[23px] overflow-clip rounded-[14px] top-[525px] w-[314px]" data-name="Badge / SCHOOL ANNOUNCEMENT">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-[1.4] left-[12px] text-[#1d2630] text-[9px] top-[8px] tracking-[0.72px] w-[288px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        SCHOOL ANNOUNCEMENT · 22 DEC 2023
      </p>
    </div>
  );
}

function EvidenceSchoolAnnouncement() {
  return (
    <div className="absolute bg-white border border-[#c9e5f0] border-solid h-[720px] left-[96px] overflow-clip rounded-[26px] top-[330px] w-[750px]" data-name="Evidence / School announcement">
      <div className="absolute h-[474px] left-[29px] rounded-[16px] top-[29px] w-[690px]" data-name="Image / Facebook announcement · FIT">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[16px]">
          <img alt="" className="absolute h-[99.75%] left-0 max-w-none top-[0.13%] w-[101.74%]" src={imgImageFacebookAnnouncementFit} />
        </div>
      </div>
      <BadgeSchoolAnnouncement />
      <p className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[34px] leading-[1.4] left-[23px] text-[#1d2630] text-[25px] top-[575px] w-[690px]">The winning concept became official.</p>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[72px] leading-[1.4] left-[23px] text-[#1d2630] text-[16px] top-[623px] w-[690px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The school’s public post names Venilina Georgieva, Grade 9B, as the first-place winner and confirms that the selected mark would become the project’s official logo.
      </p>
    </div>
  );
}

function BadgeVotingResult() {
  return (
    <div className="absolute bg-[#f2a6c1] h-[28px] left-[23px] overflow-clip rounded-[14px] top-[665px] w-[180px]" data-name="Badge / VOTING RESULT">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-[1.4] left-[12px] text-[#1d2630] text-[9px] top-[8px] tracking-[0.72px] w-[160px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        VOTING RESULT · PROPOSAL #12
      </p>
    </div>
  );
}

function EvidenceVotingResult() {
  return (
    <div className="absolute bg-white border border-[#c9e5f0] border-solid h-[720px] left-[882px] overflow-clip rounded-[26px] top-[330px] w-[462px]" data-name="Evidence / Voting result">
      <div className="absolute h-[626px] left-[23px] rounded-[16px] top-[23px] w-[414px]" data-name="Image / Google Forms result · FIT">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[16px] size-full" src={imgImageGoogleFormsResultFit} />
      </div>
      <BadgeVotingResult />
    </div>
  );
}

function MetricWinningProposal() {
  return (
    <div className="absolute bg-white h-[170px] left-0 overflow-clip rounded-[24px] text-[#1d2630] top-0 w-[294px]" data-name="Metric / winning proposal">
      <p className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[61px] left-[24px] text-[42px] top-[23px] w-[246px]">#12</p>
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[20px] left-[24px] text-[11px] top-[111px] tracking-[1.1px] w-[246px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        WINNING PROPOSAL
      </p>
    </div>
  );
}

function MetricRecordedVotes() {
  return (
    <div className="absolute bg-[#f2a6c1] h-[170px] left-[318px] overflow-clip rounded-[24px] text-[#1d2630] top-0 w-[294px]" data-name="Metric / recorded votes">
      <p className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[61px] left-[24px] text-[42px] top-[23px] w-[246px]">27</p>
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[20px] left-[24px] text-[11px] top-[111px] tracking-[1.1px] w-[246px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        RECORDED VOTES
      </p>
    </div>
  );
}

function MetricLargestShare() {
  return (
    <div className="absolute bg-[#e8b638] h-[170px] left-[636px] overflow-clip rounded-[24px] text-[#1d2630] top-0 w-[294px]" data-name="Metric / largest share">
      <p className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[61px] left-[24px] text-[42px] top-[23px] w-[246px]">13.5%</p>
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[20px] left-[24px] text-[11px] top-[111px] tracking-[1.1px] w-[246px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        LARGEST SHARE
      </p>
    </div>
  );
}

function MetricFirstPlace() {
  return (
    <div className="absolute bg-[#1d2630] h-[170px] left-[954px] overflow-clip rounded-[24px] text-white top-0 w-[294px]" data-name="Metric / first place">
      <p className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[61px] left-[24px] text-[42px] top-[23px] w-[246px]">1 / 30</p>
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[20px] left-[24px] text-[11px] top-[111px] tracking-[1.1px] w-[246px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        FIRST PLACE
      </p>
    </div>
  );
}

function OutcomeMetrics() {
  return (
    <div className="[word-break:break-word] absolute h-[170px] leading-[1.4] left-[96px] overflow-clip top-[1110px] w-[1248px]" data-name="Outcome / Metrics">
      <MetricWinningProposal />
      <MetricRecordedVotes />
      <MetricLargestShare />
      <MetricFirstPlace />
    </div>
  );
}

function AccentGold() {
  return <div className="absolute bg-[#e8b638] h-[162px] left-[34px] rounded-[5px] top-[34px] w-[10px]" data-name="Accent / Gold" />;
}

function OutcomeStatement() {
  return (
    <div className="absolute bg-[#1d2630] h-[230px] left-[96px] overflow-clip rounded-[28px] top-[1330px] w-[1248px]" data-name="Outcome / Statement">
      <AccentGold />
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[18px] leading-[1.4] left-[72px] text-[#e8b638] text-[11px] top-[34px] tracking-[1.32px] w-[180px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        OUTCOME
      </p>
      <p className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[72px] leading-[1.4] left-[72px] text-[32px] text-white top-[68px] w-[690px]">From Procreate sketch to official project identity.</p>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[132px] leading-[1.4] left-[792px] text-[17px] text-white top-[45px] w-[410px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The result validates both the visual idea and its clarity: one friendly symbol connected technology, mathematics and learning strongly enough to stand out among 30 international proposals.
      </p>
    </div>
  );
}

function SectionValidationOutcome() {
  return (
    <div className="bg-[#ddf3fb] h-[1650px] overflow-clip relative shrink-0 w-full" data-name="Section / Validation & Outcome">
      <Chip07Validation />
      <div className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[135px] leading-[0] left-[96px] text-[#1d2630] text-[56px] top-[140px] w-[760px]">
        <p className="leading-[1.4] mb-0">Selected by</p>
        <p className="leading-[1.4]">the community.</p>
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[145px] leading-[1.4] left-[954px] text-[#1d2630] text-[20px] top-[96px] w-[390px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        The final mark was not only presented — it was tested in a public vote and selected as the official identity for the Erasmus+ IMET Games project.
      </p>
      <EvidenceSchoolAnnouncement />
      <EvidenceVotingResult />
      <OutcomeMetrics />
      <OutcomeStatement />
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[26px] leading-[1.4] left-[96px] opacity-70 text-[#1d2630] text-[12px] top-[1583px] w-[1248px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Voting evidence shows 27 votes (13.5%) for proposal #12. The chart reports 200 responses, while the form header displays 201 total submissions.
      </p>
    </div>
  );
}

function Chip08Reflection() {
  return (
    <div className="absolute bg-[#fbe8ef] h-[27px] left-[96px] overflow-clip rounded-[14px] top-[76px] w-[150px]" data-name="Chip / 08 · REFLECTION">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[12px] leading-[1.4] left-[14px] text-[#1d2630] text-[10px] top-[7px] tracking-[1px] w-[124px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        08 · REFLECTION
      </p>
    </div>
  );
}

function Learning() {
  return (
    <div className="absolute bg-white border border-[#e7e1d9] border-solid h-[250px] left-0 overflow-clip rounded-[24px] top-0 w-[294px]" data-name="Learning / 01">
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[22px] left-[21px] text-[#e8b638] text-[12px] top-[19px] tracking-[1.44px] w-[60px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        01
      </p>
      <p className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[58px] left-[21px] text-[#1d2630] text-[23px] top-[62px] w-[250px]">Concept before decoration</p>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[84px] left-[21px] text-[#1d2630] text-[15px] top-[136px] w-[250px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Start with the shared idea, then decide which visual details truly support it.
      </p>
    </div>
  );
}

function Learning1() {
  return (
    <div className="absolute bg-white border border-[#e7e1d9] border-solid h-[250px] left-[318px] overflow-clip rounded-[24px] top-0 w-[294px]" data-name="Learning / 02">
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[22px] left-[21px] text-[#e8b638] text-[12px] top-[19px] tracking-[1.44px] w-[60px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        02
      </p>
      <p className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[58px] left-[21px] text-[#1d2630] text-[23px] top-[62px] w-[250px]">Simplify complex subjects</p>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[84px] left-[21px] text-[#1d2630] text-[15px] top-[136px] w-[250px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Mathematics and informatics can coexist when each is reduced to a recognisable form.
      </p>
    </div>
  );
}

function Learning2() {
  return (
    <div className="absolute bg-white border border-[#e7e1d9] border-solid h-[250px] left-[636px] overflow-clip rounded-[24px] top-0 w-[294px]" data-name="Learning / 03">
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[22px] left-[21px] text-[#e8b638] text-[12px] top-[19px] tracking-[1.44px] w-[60px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        03
      </p>
      <p className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[58px] left-[21px] text-[#1d2630] text-[23px] top-[62px] w-[250px]">Design at small scale</p>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[84px] left-[21px] text-[#1d2630] text-[15px] top-[136px] w-[250px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        A competition logo must stay legible in a poll, a social post and a digital interface.
      </p>
    </div>
  );
}

function Learning3() {
  return (
    <div className="absolute bg-white border border-[#e7e1d9] border-solid h-[250px] left-[954px] overflow-clip rounded-[24px] top-0 w-[294px]" data-name="Learning / 04">
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[22px] left-[21px] text-[#e8b638] text-[12px] top-[19px] tracking-[1.44px] w-[60px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        04
      </p>
      <p className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[58px] left-[21px] text-[#1d2630] text-[23px] top-[62px] w-[250px]">Use feedback as evidence</p>
      <p className="absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[84px] left-[21px] text-[#1d2630] text-[15px] top-[136px] w-[250px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Public voting showed which concept communicated fastest — and why clarity wins.
      </p>
    </div>
  );
}

function LearningsCards() {
  return (
    <div className="[word-break:break-word] absolute h-[250px] leading-[1.4] left-[96px] overflow-clip top-[300px] w-[1248px]" data-name="Learnings / Cards">
      <Learning />
      <Learning1 />
      <Learning2 />
      <Learning3 />
    </div>
  );
}

function ReflectionQuote() {
  return (
    <div className="[word-break:break-word] absolute bg-[#1d2630] h-[165px] left-[96px] overflow-clip rounded-[28px] top-[600px] w-[1248px]" data-name="Reflection / Quote">
      <p className="absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[120px] leading-[1.4] left-[30px] text-[#e8b638] text-[90px] top-[14px] w-[80px]">“</p>
      <div className="absolute font-['Space_Grotesk:Medium',sans-serif] font-medium h-[100px] leading-[0] left-[134px] text-[30px] text-white top-[28px] w-[700px]">
        <p className="leading-[1.4] mb-0">A logo does not need to show everything.</p>
        <p className="leading-[1.4]">It needs to make the right idea understood.</p>
      </div>
      <p className="absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[70px] leading-[1.4] left-[864px] text-[11px] text-white top-[48px] tracking-[1.1px] w-[334px] whitespace-pre-wrap" style={{ fontVariationSettings: '"opsz" 14' }}>{`PROCREATE  ·  VISUAL ABSTRACTION  ·  ICON DESIGN  · PRESENTATION`}</p>
    </div>
  );
}

function SectionLearnings() {
  return (
    <div className="bg-[#f8f5ef] h-[850px] overflow-clip relative shrink-0 w-full" data-name="Section / Learnings">
      <Chip08Reflection />
      <div className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[125px] leading-[0] left-[96px] text-[#1d2630] text-[54px] top-[126px] w-[700px]">
        <p className="leading-[1.4] mb-0">What this project</p>
        <p className="leading-[1.4]">taught me.</p>
      </div>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[125px] leading-[1.4] left-[954px] text-[#1d2630] text-[19px] top-[92px] w-[390px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Winning mattered, but the lasting value was learning how to turn several abstract subjects into one clear, memorable visual idea.
      </p>
      <LearningsCards />
      <ReflectionQuote />
    </div>
  );
}

function ButtonBackToTop() {
  return (
    <button className="absolute bg-white block cursor-pointer h-[54px] left-[1154px] overflow-clip rounded-[27px] top-[82px] w-[190px]" data-name="Button / Back to top">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[14px] leading-none left-[41px] text-[#1d2630] text-[12px] text-left top-[20px] tracking-[1.08px] w-[145px] whitespace-pre-wrap" style={{ fontVariationSettings: '"opsz" 14' }}>{`BACK TO TOP  ↑`}</p>
    </button>
  );
}

function SectionFooter() {
  return (
    <div className="bg-[#1d2630] h-[250px] overflow-clip relative shrink-0 w-full" data-name="Section / Footer">
      <p className="[word-break:break-word] absolute font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[18px] leading-[1.4] left-[96px] text-[#e8b638] text-[11px] top-[54px] tracking-[1.32px] w-[420px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        PROJECT DESIGN · PROCREATE · 2023
      </p>
      <p className="[word-break:break-word] absolute font-['Space_Grotesk:Bold',sans-serif] font-bold h-[55px] leading-[1.4] left-[96px] text-[35px] text-white top-[86px] w-[720px]">IMET Games — official logo</p>
      <p className="[word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[25px] leading-[1.4] left-[96px] text-[15px] text-white top-[164px] w-[420px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Designed by Venilina Georgieva
      </p>
      <ButtonBackToTop />
      <p className="-translate-x-full [word-break:break-word] absolute font-['DM_Sans:Regular',sans-serif] font-normal h-[50px] leading-[1.4] left-[1344px] text-[14px] text-right text-white top-[157px] w-[302px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        A compact visual identity shaped for learning, play and international collaboration.
      </p>
    </div>
  );
}

function DesktopFullProjectDesignEditable() {
  return (
    <div className="absolute bg-[#f8f5ef] content-stretch flex flex-col items-start left-0 overflow-clip top-0 w-[1440px]" data-name="Desktop / Full Project Design — Editable">
      <SectionHero />
      <SectionOverview />
      <SectionConceptAnatomy />
      <SectionProcess />
      <SectionFinalMark />
      <SectionApplications />
      <SectionVisualSystem />
      <SectionValidationOutcome />
      <SectionLearnings />
      <SectionFooter />
    </div>
  );
}

function NavOverview() {
  return (
    <button className="absolute content-stretch flex items-start left-0 overflow-clip py-[7px] top-0" data-name="Nav / Overview">
      <p className="[word-break:break-word] font-['DM_Sans:Medium',sans-serif] font-medium h-[13px] leading-none relative shrink-0 text-[#1d2630] text-[13px] text-left w-[58px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Overview
      </p>
    </button>
  );
}

function NavConcept() {
  return (
    <button className="absolute content-stretch flex h-[25px] items-start left-[90px] overflow-clip py-[7px] top-[0.5px] w-[65px]" data-name="Nav / Concept">
      <p className="[word-break:break-word] font-['DM_Sans:Medium',sans-serif] font-medium h-[42px] leading-none relative shrink-0 text-[#2b3631] text-[13px] text-left w-[65px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Concept
      </p>
    </button>
  );
}

function NavProcess() {
  return (
    <button className="absolute content-stretch flex items-start left-[172px] overflow-clip py-[7px] top-0 w-[49px]" data-name="Nav / Process">
      <p className="[word-break:break-word] font-['DM_Sans:Medium',sans-serif] font-medium h-[13px] leading-none relative shrink-0 text-[#1d2630] text-[13px] text-left w-[49px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Process
      </p>
    </button>
  );
}

function NavApplications() {
  return (
    <button className="absolute content-stretch flex items-start left-[253px] overflow-clip py-[7px] top-0 w-[76px]" data-name="Nav / Applications">
      <p className="[word-break:break-word] font-['DM_Sans:Medium',sans-serif] font-medium leading-none relative shrink-0 text-[#1d2630] text-[13px] text-left w-[76px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Applicati
      </p>
    </button>
  );
}

function NavOutcome() {
  return (
    <button className="absolute content-stretch flex items-start left-[365px] overflow-clip py-[7px] top-0" data-name="Nav / Outcome">
      <p className="[word-break:break-word] font-['DM_Sans:Medium',sans-serif] font-medium h-[13px] leading-none relative shrink-0 text-[#1d2630] text-[13px] text-left w-[58px]" style={{ fontVariationSettings: '"opsz" 14' }}>
        Outcome
      </p>
    </button>
  );
}

function NavigationLinks() {
  return (
    <div className="cursor-pointer h-[27px] overflow-clip relative shrink-0 w-[423px]" data-name="Navigation links">
      <NavOverview />
      <NavConcept />
      <NavProcess />
      <NavApplications />
      <NavOutcome />
    </div>
  );
}

function NavigationSticky() {
  return (
    <div className="absolute bg-[rgba(248,245,239,0.97)] h-[96px] left-0 top-0 w-[1440px]" data-name="Navigation / Sticky">
      <div className="content-stretch flex items-center justify-between overflow-clip px-[96px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['DM_Sans:SemiBold',sans-serif] font-semibold h-[11px] leading-none relative shrink-0 text-[#1d2630] text-[11px] tracking-[1.32px] w-[190px]" style={{ fontVariationSettings: '"opsz" 14' }}>
          PORTFOLIO / PROCREATE
        </p>
        <NavigationLinks />
      </div>
      <div aria-hidden className="absolute border border-[#e7e0d4] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

export default function DesktopPrototype() {
  return (
    <div className="bg-[#f8f5ef] relative size-full" data-name="Desktop / Prototype · 1440×900">
      <DesktopFullProjectDesignEditable />
      <div className="absolute h-[160px] left-[510px] top-[6540px] w-[170px]" data-name="Logo / Exact / Badge" />
      <div className="absolute h-[197.053px] left-[197px] top-[5784px] w-[208px]" data-name="download-removebg-preview 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-[-0.05%] max-w-none size-full top-[0.05%]" src={imgDownloadRemovebgPreview1} />
        </div>
      </div>
      <div className="absolute h-[427px] left-[128px] top-[4566px] w-[451px]" data-name="download-removebg-preview 2">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-[-0.2%] max-w-none size-full top-[0.08%]" src={imgDownloadRemovebgPreview1} />
        </div>
      </div>
      <div className="absolute h-[230px] left-[776px] top-[6566px] w-[243px]" data-name="download-removebg-preview 3">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute left-[-0.2%] max-w-none size-full top-[0.08%]" src={imgDownloadRemovebgPreview1} />
        </div>
      </div>
      <NavigationSticky />
    </div>
  );
}