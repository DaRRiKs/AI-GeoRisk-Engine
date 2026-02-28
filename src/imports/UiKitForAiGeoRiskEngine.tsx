import svgPaths from "./svg-jvx3mv8pc8";
import imgS from "figma:asset/1ec09bc7c3eda667fabc262afd1a2fcc2d4669a8.png";
import imgS1 from "figma:asset/f045c97e85e2f876944827ce08e42c95064697fa.png";

function Icon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p25fc4100} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="bg-[#0ea5e9] relative rounded-[10px] shrink-0 size-[40px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon />
      </div>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-[158.863px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-0 not-italic text-[#38bdf8] text-[13px] top-[0.6px] tracking-[1.95px] uppercase">AI GeoRisk Engine</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex gap-[12px] h-[40px] items-center left-[183.6px] top-[48px] w-[1152px]" data-name="Container">
      <Container2 />
      <Text />
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[43.2px] left-[183.6px] top-[104px] w-[1152px]" data-name="Heading 1">
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[43.2px] left-0 not-italic text-[36px] text-white top-[-0.8px]">{`Design System & UI Kit`}</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="absolute h-[48px] left-[183.6px] top-[159.2px] w-[576px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#94a3b8] text-[15px] top-[-0.6px] w-[538px] whitespace-pre-wrap">A comprehensive component library for a professional B2B SaaS platform merging Data Analysis, Computer Vision, and AI with International Relations.</p>
    </div>
  );
}

function N() {
  return (
    <div className="absolute bg-[#ecfeff] content-stretch flex h-[27.6px] items-center left-0 px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[103.738px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#a5f3fc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0ea5e9] text-[12px]">Data Analysis</p>
    </div>
  );
}

function N1() {
  return (
    <div className="absolute bg-[#ecfeff] content-stretch flex h-[27.6px] items-center left-[115.74px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[121.287px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#a5f3fc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0ea5e9] text-[12px]">Computer Vision</p>
    </div>
  );
}

function N2() {
  return (
    <div className="absolute bg-[#ecfeff] content-stretch flex h-[27.6px] items-center left-[249.02px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[108.55px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#a5f3fc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0ea5e9] text-[12px]">Geopolitical AI</p>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute h-[27.6px] left-[183.6px] top-[231.2px] w-[1152px]" data-name="Container">
      <N />
      <N1 />
      <N2 />
    </div>
  );
}

function Container() {
  return (
    <div className="absolute bg-[#1e2a5e] h-[306.8px] left-0 top-0 w-[1519.2px]" data-name="Container">
      <Container1 />
      <Heading />
      <Paragraph />
      <Container3 />
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[16.5px] left-0 top-0 w-[1104px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0ea5e9] text-[11px] top-[0.6px] tracking-[2.2px] uppercase">01 — Foundation</p>
    </div>
  );
}

function Heading1() {
  return (
    <div className="absolute h-[31.2px] left-0 top-[24.5px] w-[1104px]" data-name="Heading 2">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[31.2px] left-0 not-italic text-[#0f172a] text-[24px] top-[-0.2px]">Color System</p>
    </div>
  );
}

function Container5() {
  return <div className="absolute bg-[#0ea5e9] h-[2px] left-0 top-[67.7px] w-[64px]" data-name="Container" />;
}

function X() {
  return (
    <div className="h-[69.7px] relative shrink-0 w-full" data-name="x">
      <Paragraph1 />
      <Heading1 />
      <Container5 />
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">{`Primary & Secondary`}</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[46.65px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[11px] text-white top-[0.6px]">#1E2A5E</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-[#1e2a5e] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[264px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end pb-[12.8px] pl-[12.8px] pr-[0.8px] pt-[0.8px] relative size-full">
          <Text1 />
        </div>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[18px] relative shrink-0 w-[264px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#0f172a] text-[12px] top-[-0.2px]">Deep Indigo</p>
      </div>
    </div>
  );
}

function M() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="m">
      <Container9 />
      <Text2 />
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[49.888px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[11px] text-white top-[0.6px]">#2D3A7E</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[#2d3a7e] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[264px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end pb-[12.8px] pl-[12.8px] pr-[0.8px] pt-[0.8px] relative size-full">
          <Text3 />
        </div>
      </div>
    </div>
  );
}

function Text4() {
  return (
    <div className="h-[18px] relative shrink-0 w-[264px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#0f172a] text-[12px] top-[-0.2px]">Navy 600</p>
      </div>
    </div>
  );
}

function M1() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="m">
      <Container10 />
      <Text4 />
    </div>
  );
}

function Text5() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[49.438px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[11px] text-white top-[0.6px]">#0EA5E9</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="bg-[#0ea5e9] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[264px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end pb-[12.8px] pl-[12.8px] pr-[0.8px] pt-[0.8px] relative size-full">
          <Text5 />
        </div>
      </div>
    </div>
  );
}

function Text6() {
  return (
    <div className="h-[18px] relative shrink-0 w-[264px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#0f172a] text-[12px] top-[-0.2px]">Vibrant Cyan</p>
      </div>
    </div>
  );
}

function M2() {
  return (
    <div className="col-3 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="m">
      <Container11 />
      <Text6 />
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[49.825px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0f172a] text-[11px] top-[0.6px]">#38BDF8</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="bg-[#38bdf8] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[264px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end pb-[12.8px] pl-[12.8px] pr-[0.8px] pt-[0.8px] relative size-full">
          <Text7 />
        </div>
      </div>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[18px] relative shrink-0 w-[264px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#0f172a] text-[12px] top-[-0.2px]">Cyan 400</p>
      </div>
    </div>
  );
}

function M3() {
  return (
    <div className="col-4 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="m">
      <Container12 />
      <Text8 />
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[106px] relative shrink-0 w-full" data-name="Container">
      <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(4,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] relative size-full">
        <M />
        <M1 />
        <M2 />
        <M3 />
      </div>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[136px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph2 />
      <Container8 />
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">Semantic / Risk Colors</p>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[53.2px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[11px] text-white top-[0.6px]">#DC4A5A</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="bg-[#dc4a5a] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[357.325px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end pb-[12.8px] pl-[12.8px] pr-[0.8px] pt-[0.8px] relative size-full">
          <Text9 />
        </div>
      </div>
    </div>
  );
}

function Text10() {
  return (
    <div className="h-[18px] relative shrink-0 w-[357.325px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#0f172a] text-[12px] top-[-0.2px]">Risk — High</p>
      </div>
    </div>
  );
}

function M4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[106px] items-start left-0 top-0 w-[357.325px]" data-name="m">
      <Container15 />
      <Text10 />
    </div>
  );
}

function Text11() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[50.3px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0f172a] text-[11px] top-[0.6px]">#EAB308</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="bg-[#eab308] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[357.337px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end pb-[12.8px] pl-[12.8px] pr-[0.8px] pt-[0.8px] relative size-full">
          <Text11 />
        </div>
      </div>
    </div>
  );
}

function Text12() {
  return (
    <div className="h-[18px] relative shrink-0 w-[357.337px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#0f172a] text-[12px] top-[-0.2px]">Risk — Warning</p>
      </div>
    </div>
  );
}

function M5() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[106px] items-start left-[373.32px] top-0 w-[357.337px]" data-name="m">
      <Container16 />
      <Text12 />
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[49.025px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[11px] text-white top-[0.6px]">#22C55E</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="bg-[#22c55e] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[357.325px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end pb-[12.8px] pl-[12.8px] pr-[0.8px] pt-[0.8px] relative size-full">
          <Text13 />
        </div>
      </div>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[18px] relative shrink-0 w-[357.325px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#0f172a] text-[12px] top-[-0.2px]">Risk — Stable</p>
      </div>
    </div>
  );
}

function M6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] h-[106px] items-start left-[746.66px] top-0 w-[357.325px]" data-name="m">
      <Container17 />
      <Text14 />
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[106px] relative shrink-0 w-full" data-name="Container">
      <M4 />
      <M5 />
      <M6 />
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[136px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph3 />
      <Container14 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">{`Neutrals & Backgrounds`}</p>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[47.563px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0f172a] text-[11px] top-[0.6px]">#F8F9FA</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="bg-[#f8f9fa] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[208px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end pb-[12.8px] pl-[12.8px] pr-[0.8px] pt-[0.8px] relative size-full">
          <Text15 />
        </div>
      </div>
    </div>
  );
}

function Text16() {
  return (
    <div className="h-[18px] relative shrink-0 w-[208px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#0f172a] text-[12px] top-[-0.2px]">Background</p>
      </div>
    </div>
  );
}

function M7() {
  return (
    <div className="col-1 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="m">
      <Container20 />
      <Text16 />
    </div>
  );
}

function Text17() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[45.888px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0f172a] text-[11px] top-[0.6px]">#FFFFFF</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[208px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end pb-[12.8px] pl-[12.8px] pr-[0.8px] pt-[0.8px] relative size-full">
          <Text17 />
        </div>
      </div>
    </div>
  );
}

function Text18() {
  return (
    <div className="h-[18px] relative shrink-0 w-[208px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#0f172a] text-[12px] top-[-0.2px]">Container</p>
      </div>
    </div>
  );
}

function M8() {
  return (
    <div className="col-2 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="m">
      <Container21 />
      <Text18 />
    </div>
  );
}

function Text19() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[46.65px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[11px] text-white top-[0.6px]">#0F172A</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="bg-[#0f172a] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[208px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end pb-[12.8px] pl-[12.8px] pr-[0.8px] pt-[0.8px] relative size-full">
          <Text19 />
        </div>
      </div>
    </div>
  );
}

function Text20() {
  return (
    <div className="h-[18px] relative shrink-0 w-[208px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#0f172a] text-[12px] top-[-0.2px]">Text Primary</p>
      </div>
    </div>
  );
}

function M9() {
  return (
    <div className="col-3 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="m">
      <Container22 />
      <Text20 />
    </div>
  );
}

function Text21() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[48.763px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[11px] text-white top-[0.6px]">#64748B</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="bg-[#64748b] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[208px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end pb-[12.8px] pl-[12.8px] pr-[0.8px] pt-[0.8px] relative size-full">
          <Text21 />
        </div>
      </div>
    </div>
  );
}

function Text22() {
  return (
    <div className="h-[18px] relative shrink-0 w-[208px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#0f172a] text-[12px] top-[-0.2px]">Text Secondary</p>
      </div>
    </div>
  );
}

function M10() {
  return (
    <div className="col-4 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="m">
      <Container23 />
      <Text22 />
    </div>
  );
}

function Text23() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[48.025px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0f172a] text-[11px] top-[0.6px]">#E2E8F0</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="bg-[#e2e8f0] flex-[1_0_0] min-h-px min-w-px relative rounded-[10px] w-[208px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
      <div className="flex flex-row items-end size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end pb-[12.8px] pl-[12.8px] pr-[0.8px] pt-[0.8px] relative size-full">
          <Text23 />
        </div>
      </div>
    </div>
  );
}

function Text24() {
  return (
    <div className="h-[18px] relative shrink-0 w-[208px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#0f172a] text-[12px] top-[-0.2px]">Border</p>
      </div>
    </div>
  );
}

function M11() {
  return (
    <div className="col-5 content-stretch flex flex-col gap-[8px] items-start justify-self-stretch relative row-1 self-stretch shrink-0" data-name="m">
      <Container24 />
      <Text24 />
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[106px] relative shrink-0 w-full" data-name="Container">
      <div className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(5,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] relative size-full">
        <M7 />
        <M8 />
        <M9 />
        <M10 />
        <M11 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] h-[136px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph4 />
      <Container19 />
    </div>
  );
}

function Container6() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[456px] items-start relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container13 />
      <Container18 />
    </div>
  );
}

function Section() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[557.7px] items-start relative shrink-0 w-full" data-name="Section">
      <X />
      <Container6 />
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="absolute h-[16.5px] left-0 top-0 w-[1104px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0ea5e9] text-[11px] top-[0.6px] tracking-[2.2px] uppercase">02 — Foundation</p>
    </div>
  );
}

function Heading2() {
  return (
    <div className="absolute h-[31.2px] left-0 top-[24.5px] w-[1104px]" data-name="Heading 2">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[31.2px] left-0 not-italic text-[#0f172a] text-[24px] top-[-0.2px]">Typography Scale</p>
    </div>
  );
}

function Container25() {
  return <div className="absolute bg-[#0ea5e9] h-[2px] left-0 top-[67.7px] w-[64px]" data-name="Container" />;
}

function X1() {
  return (
    <div className="h-[69.7px] relative shrink-0 w-full" data-name="x">
      <Paragraph5 />
      <Heading2 />
      <Container25 />
    </div>
  );
}

function Text25() {
  return (
    <div className="absolute h-[16.5px] left-0 top-[22.4px] w-[112px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#64748b] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">H1 / Hero</p>
    </div>
  );
}

function Text26() {
  return (
    <div className="absolute h-[43.2px] left-[136px] top-0 w-[323.263px]" data-name="Text">
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[43.2px] left-0 not-italic text-[#0f172a] text-[36px] top-[-0.8px]">AI GeoRisk Engine</p>
    </div>
  );
}

function Text27() {
  return (
    <div className="absolute h-[16.5px] left-[483.26px] top-[22.4px] w-[56.95px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#94a3b8] text-[11px] top-[0.6px]">36px / 800</p>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-b-[0.8px] border-solid inset-0 pointer-events-none" />
      <Text25 />
      <Text26 />
      <Text27 />
    </div>
  );
}

function Text28() {
  return (
    <div className="absolute h-[16.5px] left-0 top-[12px] w-[112px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#64748b] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">H2 / Section</p>
    </div>
  );
}

function Text29() {
  return (
    <div className="absolute h-[31.2px] left-[136px] top-0 w-[312.225px]" data-name="Text">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[31.2px] left-0 not-italic text-[#0f172a] text-[24px] top-[-0.2px]">Geopolitical Risk Analytics</p>
    </div>
  );
}

function Text30() {
  return (
    <div className="absolute h-[16.5px] left-[472.22px] top-[12px] w-[56.225px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#94a3b8] text-[11px] top-[0.6px]">24px / 700</p>
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[52px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-b-[0.8px] border-solid inset-0 pointer-events-none" />
      <Text28 />
      <Text29 />
      <Text30 />
    </div>
  );
}

function Text31() {
  return (
    <div className="absolute h-[16.5px] left-0 top-[7.2px] w-[112px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#64748b] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">H3 / Card</p>
    </div>
  );
}

function Text32() {
  return (
    <div className="absolute h-[25.2px] left-[136px] top-0 w-[218.213px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[25.2px] left-0 not-italic text-[#0f172a] text-[18px] top-[0.6px]">Risk Assessment Module</p>
    </div>
  );
}

function Text33() {
  return (
    <div className="absolute h-[16.5px] left-[378.21px] top-[7.2px] w-[54.625px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#94a3b8] text-[11px] top-[0.6px]">18px / 600</p>
    </div>
  );
}

function Container29() {
  return (
    <div className="h-[46px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-b-[0.8px] border-solid inset-0 pointer-events-none" />
      <Text31 />
      <Text32 />
      <Text33 />
    </div>
  );
}

function Text34() {
  return (
    <div className="absolute h-[16.5px] left-0 top-[4.8px] w-[112px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#64748b] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">Body</p>
    </div>
  );
}

function Text35() {
  return (
    <div className="absolute h-[48px] left-[136px] top-0 w-[823.763px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#334155] text-[15px] top-[-0.6px] w-[815px] whitespace-pre-wrap">Leveraging deep learning models and satellite imagery analysis to generate real-time geopolitical risk assessments for enterprise decision-making.</p>
    </div>
  );
}

function Text36() {
  return (
    <div className="absolute h-[16.5px] left-[983.76px] top-[4.8px] w-[54.638px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#94a3b8] text-[11px] top-[0.6px]">15px / 400</p>
    </div>
  );
}

function Container30() {
  return (
    <div className="h-[68.8px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-b-[0.8px] border-solid inset-0 pointer-events-none" />
      <Text34 />
      <Text35 />
      <Text36 />
    </div>
  );
}

function Text37() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[112px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#64748b] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">Small / Label</p>
      </div>
    </div>
  );
}

function Text38() {
  return (
    <div className="h-[18px] relative shrink-0 w-[227.088px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px]">Last updated: Feb 28, 2026 · 14:32 UTC</p>
      </div>
    </div>
  );
}

function Text39() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[54.237px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#94a3b8] text-[11px] top-[0.6px]">12px / 500</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex gap-[24px] h-[38.8px] items-start pb-[0.8px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-b-[0.8px] border-solid inset-0 pointer-events-none" />
      <Text37 />
      <Text38 />
      <Text39 />
    </div>
  );
}

function Text40() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[112px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#64748b] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">Caption / Tag</p>
      </div>
    </div>
  );
}

function Text41() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[265.337px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0ea5e9] text-[11px] top-[0.6px] tracking-[1.65px] uppercase">DATA CLASSIFICATION: CONFIDENTIAL</p>
      </div>
    </div>
  );
}

function Text42() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[91.938px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#94a3b8] text-[11px] top-[0.6px]">11px / 600 / CAPS</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex gap-[24px] h-[16.5px] items-start relative shrink-0 w-full" data-name="Container">
      <Text40 />
      <Text41 />
      <Text42 />
    </div>
  );
}

function Container26() {
  return (
    <div className="bg-white h-[471.7px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col gap-[24px] items-start pb-[0.8px] pt-[32.8px] px-[32.8px] relative size-full">
        <Container27 />
        <Container28 />
        <Container29 />
        <Container30 />
        <Container31 />
        <Container32 />
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[573.4px] items-start relative shrink-0 w-full" data-name="Section">
      <X1 />
      <Container26 />
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="absolute h-[16.5px] left-0 top-0 w-[1104px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0ea5e9] text-[11px] top-[0.6px] tracking-[2.2px] uppercase">03 — Components</p>
    </div>
  );
}

function Heading3() {
  return (
    <div className="absolute h-[31.2px] left-0 top-[24.5px] w-[1104px]" data-name="Heading 2">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[31.2px] left-0 not-italic text-[#0f172a] text-[24px] top-[-0.2px]">Buttons</p>
    </div>
  );
}

function Container33() {
  return <div className="absolute bg-[#0ea5e9] h-[2px] left-0 top-[67.7px] w-[64px]" data-name="Container" />;
}

function X2() {
  return (
    <div className="h-[69.7px] relative shrink-0 w-full" data-name="x">
      <Paragraph6 />
      <Heading3 />
      <Container33 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">Primary</p>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-[#1e2a5e] content-stretch flex h-[41px] items-center left-0 px-[20px] py-[10px] rounded-[10px] top-0 w-[88.275px]" data-name="Button">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[21px] not-italic relative shrink-0 text-[14px] text-center text-white">Default</p>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[#2d3a7e] content-stretch flex h-[41px] items-center left-[104.28px] px-[20px] py-[10px] rounded-[10px] top-0 w-[118.45px]" data-name="Button">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[21px] not-italic relative shrink-0 text-[14px] text-center text-white">Hover State</p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[20px] size-[16px] top-[12.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_2_717)" id="Icon">
          <path d={svgPaths.p3227a460} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_2_717">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-[#0ea5e9] h-[41px] left-[238.72px] rounded-[10px] top-0 w-[127.275px]" data-name="Button">
      <Icon1 />
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[76px] not-italic text-[14px] text-center text-white top-[9.6px]">With Icon</p>
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-[111.97px] size-[16px] top-[12.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1d405500} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute bg-[#0ea5e9] h-[41px] left-[382px] rounded-[10px] top-0 w-[147.975px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[62.5px] not-italic text-[14px] text-center text-white top-[9.6px]">{`View Project `}</p>
      <Icon2 />
    </div>
  );
}

function Container37() {
  return (
    <div className="h-[41px] relative shrink-0 w-full" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[75px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph7 />
      <Container37 />
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">Secondary / Outline</p>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute border-[#1e2a5e] border-[1.6px] border-solid h-[44.2px] left-0 rounded-[10px] top-0 w-[91.475px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[44.5px] not-italic text-[#1e2a5e] text-[14px] text-center top-[9.6px]">Default</p>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute bg-[#1e2a5e] border-[#1e2a5e] border-[1.6px] border-solid h-[44.2px] left-[107.47px] rounded-[10px] top-0 w-[121.65px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[59px] not-italic text-[14px] text-center text-white top-[9.6px]">Hover State</p>
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[20px] size-[16px] top-[12.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_2_712)" id="Icon">
          <path d={svgPaths.p39ee6532} id="Vector" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p14d10c00} id="Vector_2" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M1.33333 8H14.6667" id="Vector_3" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_2_712">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute border-[#0ea5e9] border-[1.6px] border-solid h-[44.2px] left-[245.12px] rounded-[10px] top-0 w-[190.838px]" data-name="Button">
      <Icon3 />
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[106px] not-italic text-[#0ea5e9] text-[14px] text-center top-[9.6px]">Secondary Accent</p>
    </div>
  );
}

function Container39() {
  return (
    <div className="h-[44.2px] relative shrink-0 w-full" data-name="Container">
      <Button4 />
      <Button5 />
      <Button6 />
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[78.2px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph8 />
      <Container39 />
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">Ghost / Text</p>
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute h-[37px] left-0 rounded-[10px] top-0 w-[119.225px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[60.5px] not-italic text-[#0ea5e9] text-[14px] text-center top-[7.6px]">Ghost Button</p>
    </div>
  );
}

function Button8() {
  return (
    <div className="absolute bg-[#f0f9ff] h-[37px] left-[135.22px] rounded-[10px] top-0 w-[110.45px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[55px] not-italic text-[#0ea5e9] text-[14px] text-center top-[7.6px]">Hover State</p>
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-[98.59px] size-[16px] top-[10.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M6 12L10 8L6 4" id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute h-[37px] left-[261.67px] rounded-[10px] top-0 w-[130.588px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[54px] not-italic text-[#64748b] text-[14px] text-center top-[7.6px]">{`Learn More `}</p>
      <Icon4 />
    </div>
  );
}

function Container41() {
  return (
    <div className="h-[37px] relative shrink-0 w-full" data-name="Container">
      <Button7 />
      <Button8 />
      <Button9 />
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[71px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph9 />
      <Container41 />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[288.2px] items-start relative shrink-0 w-full" data-name="Container">
      <Container36 />
      <Container38 />
      <Container40 />
    </div>
  );
}

function Container34() {
  return (
    <div className="bg-white h-[353.8px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col items-start pb-[0.8px] pt-[32.8px] px-[32.8px] relative size-full">
        <Container35 />
      </div>
    </div>
  );
}

function Section2() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[455.5px] items-start relative shrink-0 w-full" data-name="Section">
      <X2 />
      <Container34 />
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="absolute h-[16.5px] left-0 top-0 w-[1104px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0ea5e9] text-[11px] top-[0.6px] tracking-[2.2px] uppercase">04 — Components</p>
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute h-[31.2px] left-0 top-[24.5px] w-[1104px]" data-name="Heading 2">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[31.2px] left-0 not-italic text-[#0f172a] text-[24px] top-[-0.2px]">Form Controls</p>
    </div>
  );
}

function Container42() {
  return <div className="absolute bg-[#0ea5e9] h-[2px] left-0 top-[67.7px] w-[64px]" data-name="Container" />;
}

function X3() {
  return (
    <div className="h-[69.7px] relative shrink-0 w-full" data-name="x">
      <Paragraph10 />
      <Heading4 />
      <Container42 />
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="absolute h-[18px] left-[32.8px] top-[32.8px] w-[1038.4px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">Contact Form Inputs</p>
    </div>
  );
}

function Label() {
  return (
    <div className="absolute h-[18px] left-0 top-0 w-[330.125px]" data-name="Label">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#334155] text-[12px] top-[-0.2px]">Full Name</p>
    </div>
  );
}

function Text43() {
  return (
    <div className="absolute h-[16.5px] left-0 top-[70.6px] w-[330.125px]" data-name="Text">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#94a3b8] text-[11px] top-[0.6px]">Default State</p>
    </div>
  );
}

function TextInput() {
  return (
    <div className="absolute bg-[#f8f9fa] h-[42.6px] left-0 rounded-[10px] top-[24px] w-[330.125px]" data-name="Text Input">
      <div className="content-stretch flex items-center overflow-clip px-[16px] py-[10px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(15,23,42,0.5)]">Enter your full name</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container45() {
  return (
    <div className="absolute h-[88.7px] left-0 top-0 w-[330.125px]" data-name="Container">
      <Label />
      <Text43 />
      <TextInput />
    </div>
  );
}

function Label1() {
  return (
    <div className="absolute h-[18px] left-0 top-0 w-[330.138px]" data-name="Label">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#334155] text-[12px] top-[-0.2px]">Email Address</p>
    </div>
  );
}

function Text44() {
  return (
    <div className="absolute h-[16.5px] left-0 top-[72.2px] w-[330.138px]" data-name="Text">
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16.5px] left-0 not-italic text-[#0ea5e9] text-[11px] top-[0.6px]">Active / Focus State</p>
    </div>
  );
}

function EmailInput() {
  return (
    <div className="absolute bg-white h-[44.2px] left-0 rounded-[10px] top-[24px] w-[330.138px]" data-name="Email Input">
      <div className="content-stretch flex items-center overflow-clip px-[16px] py-[10px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#0f172a] text-[14px]">john.doe@example.com</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#0ea5e9] border-[1.6px] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_0px_0px_2px_rgba(14,165,233,0.2)]" />
    </div>
  );
}

function Container46() {
  return (
    <div className="absolute h-[88.7px] left-[354.13px] top-0 w-[330.138px]" data-name="Container">
      <Label1 />
      <Text44 />
      <EmailInput />
    </div>
  );
}

function Label2() {
  return (
    <div className="absolute h-[18px] left-0 top-0 w-[330.125px]" data-name="Label">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#334155] text-[12px] top-[-0.2px]">Email Address</p>
    </div>
  );
}

function Icon5() {
  return (
    <div className="absolute left-0 size-[12px] top-[2.25px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.pbb9d080} id="Vector" stroke="var(--stroke-0, #DC4A5A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 4.5V6.5" id="Vector_2" stroke="var(--stroke-0, #DC4A5A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 8.5H6.005" id="Vector_3" stroke="var(--stroke-0, #DC4A5A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text45() {
  return (
    <div className="absolute h-[16.5px] left-0 top-[72.2px] w-[330.125px]" data-name="Text">
      <Icon5 />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[16.5px] left-[16px] not-italic text-[#dc4a5a] text-[11px] top-[0.6px]">{` Please enter a valid email address`}</p>
    </div>
  );
}

function EmailInput1() {
  return (
    <div className="absolute bg-[#fef2f2] h-[44.2px] left-0 rounded-[10px] top-[24px] w-[330.125px]" data-name="Email Input">
      <div className="content-stretch flex items-center overflow-clip px-[16px] py-[10px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[#dc4a5a] text-[14px]">invalid-email</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#dc4a5a] border-[1.6px] border-solid inset-0 pointer-events-none rounded-[10px] shadow-[0px_0px_0px_2px_rgba(220,74,90,0.2)]" />
    </div>
  );
}

function Container47() {
  return (
    <div className="absolute h-[88.7px] left-[708.26px] top-0 w-[330.125px]" data-name="Container">
      <Label2 />
      <Text45 />
      <EmailInput1 />
    </div>
  );
}

function Container44() {
  return (
    <div className="absolute h-[88.7px] left-[32.8px] top-[66.8px] w-[1038.4px]" data-name="Container">
      <Container45 />
      <Container46 />
      <Container47 />
    </div>
  );
}

function Label3() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Label">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#334155] text-[12px] top-[-0.2px]">Message</p>
    </div>
  );
}

function TextArea() {
  return (
    <div className="bg-[#f8f9fa] h-[84.6px] relative rounded-[10px] shrink-0 w-full" data-name="Text Area">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start px-[16px] py-[10px] relative size-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic relative shrink-0 text-[14px] text-[rgba(15,23,42,0.5)]">Describe your project requirements...</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function Container48() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[6px] h-[115px] items-start left-[32.8px] top-[179.5px] w-[1038.4px]" data-name="Container">
      <Label3 />
      <TextArea />
    </div>
  );
}

function Container43() {
  return (
    <div className="bg-white h-[327.3px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <Paragraph11 />
      <Container44 />
      <Container48 />
    </div>
  );
}

function Section3() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[429px] items-start relative shrink-0 w-full" data-name="Section">
      <X3 />
      <Container43 />
    </div>
  );
}

function Paragraph12() {
  return (
    <div className="absolute h-[16.5px] left-0 top-0 w-[1104px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0ea5e9] text-[11px] top-[0.6px] tracking-[2.2px] uppercase">05 — Components</p>
    </div>
  );
}

function Heading5() {
  return (
    <div className="absolute h-[31.2px] left-0 top-[24.5px] w-[1104px]" data-name="Heading 2">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[31.2px] left-0 not-italic text-[#0f172a] text-[24px] top-[-0.2px]">{`Skill Tags & Status Badges`}</p>
    </div>
  );
}

function Container49() {
  return <div className="absolute bg-[#0ea5e9] h-[2px] left-0 top-[67.7px] w-[64px]" data-name="Container" />;
}

function X4() {
  return (
    <div className="h-[69.7px] relative shrink-0 w-full" data-name="x">
      <Paragraph12 />
      <Heading5 />
      <Container49 />
    </div>
  );
}

function Paragraph13() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">Tech Stack Tags</p>
    </div>
  );
}

function N3() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex h-[27.6px] items-center left-0 px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[103.738px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#bfdbfe] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#1e2a5e] text-[12px]">Data Analysis</p>
    </div>
  );
}

function N4() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex h-[27.6px] items-center left-[111.74px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[121.287px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#bfdbfe] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#1e2a5e] text-[12px]">Computer Vision</p>
    </div>
  );
}

function N5() {
  return (
    <div className="absolute bg-[#ecfeff] content-stretch flex h-[27.6px] items-center left-[241.03px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[66.175px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#a5f3fc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0ea5e9] text-[12px]">Python</p>
    </div>
  );
}

function N6() {
  return (
    <div className="absolute bg-[#ecfeff] content-stretch flex h-[27.6px] items-center left-[315.2px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[66.575px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#a5f3fc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0ea5e9] text-[12px]">Docker</p>
    </div>
  );
}

function N7() {
  return (
    <div className="absolute bg-[#ecfeff] content-stretch flex h-[27.6px] items-center left-[389.77px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[92.4px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#a5f3fc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0ea5e9] text-[12px]">TensorFlow</p>
    </div>
  );
}

function N8() {
  return (
    <div className="absolute bg-[#f1f5f9] content-stretch flex h-[27.6px] items-center left-[490.17px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[93.563px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#64748b] text-[12px]">PostgreSQL</p>
    </div>
  );
}

function N9() {
  return (
    <div className="absolute bg-[#f1f5f9] content-stretch flex h-[27.6px] items-center left-[591.74px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[58.213px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#64748b] text-[12px]">React</p>
    </div>
  );
}

function N10() {
  return (
    <div className="absolute bg-[#f1f5f9] content-stretch flex h-[27.6px] items-center left-[657.95px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[91.675px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#64748b] text-[12px]">Kubernetes</p>
    </div>
  );
}

function Container52() {
  return (
    <div className="h-[27.6px] relative shrink-0 w-full" data-name="Container">
      <N3 />
      <N4 />
      <N5 />
      <N6 />
      <N7 />
      <N8 />
      <N9 />
      <N10 />
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[61.6px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph13 />
      <Container52 />
    </div>
  );
}

function Paragraph14() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">Language Proficiency Tags</p>
    </div>
  );
}

function N11() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex h-[27.6px] items-center left-0 px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[85.7px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#bfdbfe] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#1e2a5e] text-[12px]">English B2</p>
    </div>
  );
}

function N12() {
  return (
    <div className="absolute bg-[#eff6ff] content-stretch flex h-[27.6px] items-center left-[93.7px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[82.162px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#bfdbfe] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#1e2a5e] text-[12px]">French C1</p>
    </div>
  );
}

function N13() {
  return (
    <div className="absolute bg-[#ecfeff] content-stretch flex h-[27.6px] items-center left-[183.86px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[102.8px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#a5f3fc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0ea5e9] text-[12px]">Arabic Native</p>
    </div>
  );
}

function N14() {
  return (
    <div className="absolute bg-[#f1f5f9] content-stretch flex h-[27.6px] items-center left-[294.66px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[90.738px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#64748b] text-[12px]">Spanish A2</p>
    </div>
  );
}

function Container54() {
  return (
    <div className="h-[27.6px] relative shrink-0 w-full" data-name="Container">
      <N11 />
      <N12 />
      <N13 />
      <N14 />
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[61.6px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph14 />
      <Container54 />
    </div>
  );
}

function Paragraph15() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">Risk Status Badges</p>
    </div>
  );
}

function Text46() {
  return <div className="absolute bg-[#dc4a5a] left-[10px] rounded-[26843500px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function G() {
  return (
    <div className="absolute bg-[#fef2f2] h-[24.5px] left-0 rounded-[26843500px] top-0 w-[87.1px]" data-name="g">
      <Text46 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[22px] not-italic text-[#dc4a5a] text-[11px] top-[4.6px] tracking-[0.55px] uppercase">Critical</p>
    </div>
  );
}

function Text47() {
  return <div className="absolute bg-[#eab308] left-[10px] rounded-[26843500px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function G1() {
  return (
    <div className="absolute bg-[#fefce8] h-[24.5px] left-[99.1px] rounded-[26843500px] top-0 w-[92.025px]" data-name="g">
      <Text47 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[22px] not-italic text-[#a16207] text-[11px] top-[4.6px] tracking-[0.55px] uppercase">Elevated</p>
    </div>
  );
}

function Text48() {
  return <div className="absolute bg-[#22c55e] left-[10px] rounded-[26843500px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function G2() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24.5px] left-[203.12px] rounded-[26843500px] top-0 w-[76.825px]" data-name="g">
      <Text48 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[22px] not-italic text-[#16a34a] text-[11px] top-[4.6px] tracking-[0.55px] uppercase">Stable</p>
    </div>
  );
}

function Text49() {
  return <div className="absolute bg-[#dc4a5a] left-[10px] rounded-[26843500px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function G3() {
  return (
    <div className="absolute bg-[#fef2f2] h-[24.5px] left-[291.95px] rounded-[26843500px] top-0 w-[128.213px]" data-name="g">
      <Text49 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[22px] not-italic text-[#dc4a5a] text-[11px] top-[4.6px] tracking-[0.55px] uppercase">Conflict Zone</p>
    </div>
  );
}

function Text50() {
  return <div className="absolute bg-[#eab308] left-[10px] rounded-[26843500px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function G4() {
  return (
    <div className="absolute bg-[#fefce8] h-[24.5px] left-[432.16px] rounded-[26843500px] top-0 w-[122.363px]" data-name="g">
      <Text50 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[22px] not-italic text-[#a16207] text-[11px] top-[4.6px] tracking-[0.55px] uppercase">Under Review</p>
    </div>
  );
}

function Text51() {
  return <div className="absolute bg-[#22c55e] left-[10px] rounded-[26843500px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function G5() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24.5px] left-[566.52px] rounded-[26843500px] top-0 w-[89.688px]" data-name="g">
      <Text51 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[22px] not-italic text-[#16a34a] text-[11px] top-[4.6px] tracking-[0.55px] uppercase">Low Risk</p>
    </div>
  );
}

function Container56() {
  return (
    <div className="h-[24.5px] relative shrink-0 w-full" data-name="Container">
      <G />
      <G1 />
      <G2 />
      <G3 />
      <G4 />
      <G5 />
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[58.5px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph15 />
      <Container56 />
    </div>
  );
}

function Container50() {
  return (
    <div className="bg-white h-[311.3px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col gap-[32px] items-start pb-[0.8px] pt-[32.8px] px-[32.8px] relative size-full">
        <Container51 />
        <Container53 />
        <Container55 />
      </div>
    </div>
  );
}

function Section4() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[413px] items-start relative shrink-0 w-full" data-name="Section">
      <X4 />
      <Container50 />
    </div>
  );
}

function Paragraph16() {
  return (
    <div className="absolute h-[16.5px] left-0 top-0 w-[1104px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0ea5e9] text-[11px] top-[0.6px] tracking-[2.2px] uppercase">06 — Components</p>
    </div>
  );
}

function Heading6() {
  return (
    <div className="absolute h-[31.2px] left-0 top-[24.5px] w-[1104px]" data-name="Heading 2">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[31.2px] left-0 not-italic text-[#0f172a] text-[24px] top-[-0.2px]">Card — Type A: Portfolio</p>
    </div>
  );
}

function Container57() {
  return <div className="absolute bg-[#0ea5e9] h-[2px] left-0 top-[67.7px] w-[64px]" data-name="Container" />;
}

function X5() {
  return (
    <div className="h-[69.7px] relative shrink-0 w-full" data-name="x">
      <Paragraph16 />
      <Heading6 />
      <Container57 />
    </div>
  );
}

function S() {
  return (
    <div className="absolute h-[192px] left-0 top-0 w-[538.4px]" data-name="S">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgS} />
    </div>
  );
}

function Text52() {
  return <div className="absolute bg-[#22c55e] left-[10px] rounded-[26843500px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function G6() {
  return (
    <div className="absolute bg-[#f0fdf4] h-[24.5px] left-[12px] rounded-[26843500px] top-[14.35px] w-[93.713px]" data-name="g">
      <Text52 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[22px] not-italic text-[#16a34a] text-[11px] top-[4.6px] tracking-[0.55px] uppercase">Featured</p>
    </div>
  );
}

function Container60() {
  return (
    <div className="h-[192px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <S />
      <G6 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pad05c0} id="Vector" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p28db2b80} id="Vector_2" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text53() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[120.325px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0ea5e9] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">Computer Vision</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[16.5px] items-center left-[24px] top-[24px] w-[490.4px]" data-name="Container">
      <Icon6 />
      <Text53 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="absolute h-[23.4px] left-[24px] top-[48.5px] w-[490.4px]" data-name="Heading 3">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[23.4px] left-0 not-italic text-[#0f172a] text-[18px] top-[0.8px]">AI Schematic Reader</p>
    </div>
  );
}

function Paragraph17() {
  return (
    <div className="absolute h-[44.8px] left-[24px] top-[79.9px] w-[490.4px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[22.4px] left-0 not-italic text-[#64748b] text-[14px] top-[0.4px] w-[463px] whitespace-pre-wrap">Deep learning model that processes satellite imagery and engineering schematics to extract geospatial intelligence data.</p>
    </div>
  );
}

function N15() {
  return (
    <div className="absolute bg-[#ecfeff] content-stretch flex h-[27.6px] items-center left-0 px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[66.175px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#a5f3fc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0ea5e9] text-[12px]">Python</p>
    </div>
  );
}

function N16() {
  return (
    <div className="absolute bg-[#ecfeff] content-stretch flex h-[27.6px] items-center left-[72.18px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[92.4px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#a5f3fc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0ea5e9] text-[12px]">TensorFlow</p>
    </div>
  );
}

function N17() {
  return (
    <div className="absolute bg-[#f1f5f9] content-stretch flex h-[27.6px] items-center left-[170.57px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[66.575px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#64748b] text-[12px]">Docker</p>
    </div>
  );
}

function Container63() {
  return (
    <div className="absolute h-[27.6px] left-[24px] top-[140.7px] w-[490.4px]" data-name="Container">
      <N15 />
      <N16 />
      <N17 />
    </div>
  );
}

function Icon7() {
  return (
    <div className="absolute left-[84.97px] size-[16px] top-[1.75px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1d405500} id="Vector_2" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link() {
  return (
    <div className="absolute h-[19.5px] left-[24px] top-[191.5px] w-[100.975px]" data-name="Link">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-0 not-italic text-[#0ea5e9] text-[13px] top-[0.6px]">{`View Project `}</p>
      <Icon7 />
    </div>
  );
}

function Container61() {
  return (
    <div className="h-[236.3px] relative shrink-0 w-full" data-name="Container">
      <Container62 />
      <Heading7 />
      <Paragraph17 />
      <Container63 />
      <Link />
    </div>
  );
}

function Container59() {
  return (
    <div className="bg-white col-1 h-[429.9px] justify-self-stretch relative rounded-[14px] row-1 shrink-0" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[0.8px] relative size-full">
          <Container60 />
          <Container61 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function S1() {
  return (
    <div className="absolute h-[192px] left-0 top-0 w-[538.4px]" data-name="S">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgS1} />
    </div>
  );
}

function Text54() {
  return <div className="absolute bg-[#eab308] left-[10px] rounded-[26843500px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function G7() {
  return (
    <div className="absolute bg-[#fefce8] h-[24.5px] left-[12px] rounded-[26843500px] top-[14.35px] w-[111.338px]" data-name="g">
      <Text54 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[22px] not-italic text-[#a16207] text-[11px] top-[4.6px] tracking-[0.55px] uppercase">In Progress</p>
    </div>
  );
}

function Container65() {
  return (
    <div className="h-[192px] overflow-clip relative shrink-0 w-full" data-name="Container">
      <S1 />
      <G7 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p90824c0} id="Vector" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M12 11.3333V6" id="Vector_2" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M8.66667 11.3333V3.33333" id="Vector_3" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M5.33333 11.3333V9.33333" id="Vector_4" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Text55() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[100.95px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0ea5e9] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">Data Analysis</p>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="absolute content-stretch flex gap-[8px] h-[16.5px] items-center left-[24px] top-[24px] w-[490.4px]" data-name="Container">
      <Icon8 />
      <Text55 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="absolute h-[23.4px] left-[24px] top-[48.5px] w-[490.4px]" data-name="Heading 3">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[23.4px] left-0 not-italic text-[#0f172a] text-[18px] top-[0.8px]">Risk Analytics Dashboard</p>
    </div>
  );
}

function Paragraph18() {
  return (
    <div className="absolute h-[44.8px] left-[24px] top-[79.9px] w-[490.4px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[22.4px] left-0 not-italic text-[#64748b] text-[14px] top-[0.4px] w-[460px] whitespace-pre-wrap">Real-time analytics platform for monitoring geopolitical risk indicators across multiple regions with predictive modeling.</p>
    </div>
  );
}

function N18() {
  return (
    <div className="absolute bg-[#ecfeff] content-stretch flex h-[27.6px] items-center left-0 px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[58.213px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#a5f3fc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0ea5e9] text-[12px]">React</p>
    </div>
  );
}

function N19() {
  return (
    <div className="absolute bg-[#ecfeff] content-stretch flex h-[27.6px] items-center left-[64.21px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[54.65px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#a5f3fc] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#0ea5e9] text-[12px]">D3.js</p>
    </div>
  );
}

function N20() {
  return (
    <div className="absolute bg-[#f1f5f9] content-stretch flex h-[27.6px] items-center left-[124.86px] px-[12.8px] py-[4.8px] rounded-[26843500px] top-0 w-[93.563px]" data-name="n">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[26843500px]" />
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[18px] not-italic relative shrink-0 text-[#64748b] text-[12px]">PostgreSQL</p>
    </div>
  );
}

function Container68() {
  return (
    <div className="absolute h-[27.6px] left-[24px] top-[140.7px] w-[490.4px]" data-name="Container">
      <N18 />
      <N19 />
      <N20 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="absolute left-[84.97px] size-[16px] top-[1.75px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M3.33333 8H12.6667" id="Vector" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1d405500} id="Vector_2" stroke="var(--stroke-0, #0EA5E9)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link1() {
  return (
    <div className="absolute h-[19.5px] left-[24px] top-[191.5px] w-[100.975px]" data-name="Link">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-0 not-italic text-[#0ea5e9] text-[13px] top-[0.6px]">{`View Project `}</p>
      <Icon9 />
    </div>
  );
}

function Container66() {
  return (
    <div className="h-[236.3px] relative shrink-0 w-full" data-name="Container">
      <Container67 />
      <Heading8 />
      <Paragraph18 />
      <Container68 />
      <Link1 />
    </div>
  );
}

function Container64() {
  return (
    <div className="bg-white col-2 h-[429.9px] justify-self-stretch relative rounded-[14px] row-1 shrink-0" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[0.8px] relative size-full">
          <Container65 />
          <Container66 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Container58() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[429.9px] relative shrink-0 w-full" data-name="Container">
      <Container59 />
      <Container64 />
    </div>
  );
}

function Section5() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[531.6px] items-start relative shrink-0 w-full" data-name="Section">
      <X5 />
      <Container58 />
    </div>
  );
}

function Paragraph19() {
  return (
    <div className="absolute h-[16.5px] left-0 top-0 w-[1104px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0ea5e9] text-[11px] top-[0.6px] tracking-[2.2px] uppercase">07 — Components</p>
    </div>
  );
}

function Heading9() {
  return (
    <div className="absolute h-[31.2px] left-0 top-[24.5px] w-[1104px]" data-name="Heading 2">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[31.2px] left-0 not-italic text-[#0f172a] text-[24px] top-[-0.2px]">Card — Type B: Analytics Widget</p>
    </div>
  );
}

function Container69() {
  return <div className="absolute bg-[#0ea5e9] h-[2px] left-0 top-[67.7px] w-[64px]" data-name="Container" />;
}

function X6() {
  return (
    <div className="h-[69.7px] relative shrink-0 w-full" data-name="x">
      <Paragraph19 />
      <Heading9 />
      <Container69 />
    </div>
  );
}

function Paragraph20() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#64748b] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">Middle East Index</p>
    </div>
  );
}

function Text56() {
  return (
    <div className="absolute h-[42px] left-0 top-0 w-[63.25px]" data-name="Text">
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[42px] left-0 not-italic text-[#0f172a] text-[28px] top-0">78.4</p>
    </div>
  );
}

function Icon10() {
  return (
    <div className="absolute left-0 size-[12px] top-[3px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p3a7e7417} id="Vector" stroke="var(--stroke-0, #DC4A5A)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 3.5H11V6.5" id="Vector_2" stroke="var(--stroke-0, #DC4A5A)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text57() {
  return (
    <div className="absolute h-[18px] left-[71.25px] top-[16.2px] w-[53.025px]" data-name="Text">
      <Icon10 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-[14px] not-italic text-[#dc4a5a] text-[12px] top-[-0.2px]">{` +4.2%`}</p>
    </div>
  );
}

function Container74() {
  return (
    <div className="h-[42px] relative shrink-0 w-full" data-name="Container">
      <Text56 />
      <Text57 />
    </div>
  );
}

function Container73() {
  return (
    <div className="h-[62.5px] relative shrink-0 w-[129.025px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Paragraph20 />
        <Container74 />
      </div>
    </div>
  );
}

function Text58() {
  return <div className="absolute bg-[#dc4a5a] left-[10px] rounded-[26843500px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function G8() {
  return (
    <div className="bg-[#fef2f2] h-[24.5px] relative rounded-[26843500px] shrink-0 w-[87.1px]" data-name="g">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text58 />
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[22px] not-italic text-[#dc4a5a] text-[11px] top-[4.6px] tracking-[0.55px] uppercase">Critical</p>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="content-stretch flex h-[62.5px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container73 />
      <G8 />
    </div>
  );
}

function V() {
  return (
    <div className="h-[32px] overflow-clip relative shrink-0 w-full" data-name="v">
      <div className="absolute inset-[12.5%_0]" data-name="Vector">
        <div className="absolute inset-[-4.17%_-1.39%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 74.0004 26.0004">
            <path d={svgPaths.p2970ee60} id="Vector" stroke="var(--stroke-0, #DC4A5A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start pr-[230.4px] relative size-full">
        <V />
      </div>
    </div>
  );
}

function Text59() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[83.4px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#94a3b8] text-[11px] top-[0.6px]">Updated 2h ago</p>
      </div>
    </div>
  );
}

function Icon11() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p277d2000} id="Vector" stroke="var(--stroke-0, #DC4A5A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10 3.84267V13.8427" id="Vector_2" stroke="var(--stroke-0, #DC4A5A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 2.15733V12.1573" id="Vector_3" stroke="var(--stroke-0, #DC4A5A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container77() {
  return (
    <div className="bg-[#fef2f2] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon11 />
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex h-[48.8px] items-center justify-between pt-[0.8px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <Text59 />
      <Container77 />
    </div>
  );
}

function Container71() {
  return (
    <div className="bg-white col-1 h-[224.9px] justify-self-stretch relative rounded-[14px] row-1 shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[0.8px] pt-[24.8px] px-[24.8px] relative size-full">
        <Container72 />
        <Container75 />
        <Container76 />
      </div>
    </div>
  );
}

function Paragraph21() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#64748b] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">EU Stability Score</p>
    </div>
  );
}

function Text60() {
  return (
    <div className="absolute h-[42px] left-0 top-0 w-[55.9px]" data-name="Text">
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[42px] left-0 not-italic text-[#0f172a] text-[28px] top-0">32.1</p>
    </div>
  );
}

function Icon12() {
  return (
    <div className="absolute left-0 size-[12px] top-[3px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p10ae5c80} id="Vector" stroke="var(--stroke-0, #22C55E)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 8.5H11V5.5" id="Vector_2" stroke="var(--stroke-0, #22C55E)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text61() {
  return (
    <div className="absolute h-[18px] left-[63.9px] top-[16.2px] w-[47.913px]" data-name="Text">
      <Icon12 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-[14px] not-italic text-[#22c55e] text-[12px] top-[-0.2px]">{` -1.8%`}</p>
    </div>
  );
}

function Container81() {
  return (
    <div className="h-[42px] relative shrink-0 w-full" data-name="Container">
      <Text60 />
      <Text61 />
    </div>
  );
}

function Container80() {
  return (
    <div className="h-[62.5px] relative shrink-0 w-[133.838px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Paragraph21 />
        <Container81 />
      </div>
    </div>
  );
}

function Text62() {
  return <div className="absolute bg-[#22c55e] left-[10px] rounded-[26843500px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function G9() {
  return (
    <div className="bg-[#f0fdf4] h-[24.5px] relative rounded-[26843500px] shrink-0 w-[76.825px]" data-name="g">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text62 />
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[22px] not-italic text-[#16a34a] text-[11px] top-[4.6px] tracking-[0.55px] uppercase">Stable</p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="content-stretch flex h-[62.5px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container80 />
      <G9 />
    </div>
  );
}

function V1() {
  return (
    <div className="h-[32px] overflow-clip relative shrink-0 w-full" data-name="v">
      <div className="absolute inset-[12.5%_0]" data-name="Vector">
        <div className="absolute inset-[-4.17%_-1.39%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 74.0004 26.0004">
            <path d={svgPaths.p558500} id="Vector" stroke="var(--stroke-0, #22C55E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start pr-[230.4px] relative size-full">
        <V1 />
      </div>
    </div>
  );
}

function Text63() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[93.45px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#94a3b8] text-[11px] top-[0.6px]">Updated 45m ago</p>
      </div>
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p37f49070} id="Vector" stroke="var(--stroke-0, #22C55E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container84() {
  return (
    <div className="bg-[#f0fdf4] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon13 />
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="h-[48.8px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pt-[0.8px] relative size-full">
          <Text63 />
          <Container84 />
        </div>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="bg-white col-2 h-[224.9px] justify-self-stretch relative rounded-[14px] row-1 shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[0.8px] pt-[24.8px] px-[24.8px] relative size-full">
        <Container79 />
        <Container82 />
        <Container83 />
      </div>
    </div>
  );
}

function Paragraph22() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#64748b] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">APAC Threat Level</p>
    </div>
  );
}

function Text64() {
  return (
    <div className="absolute h-[42px] left-0 top-0 w-[61.575px]" data-name="Text">
      <p className="absolute font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[42px] left-0 not-italic text-[#0f172a] text-[28px] top-0">54.7</p>
    </div>
  );
}

function Icon14() {
  return (
    <div className="absolute left-0 size-[12px] top-[3px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Icon">
          <path d={svgPaths.p3a7e7417} id="Vector" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 3.5H11V6.5" id="Vector_2" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Text65() {
  return (
    <div className="absolute h-[18px] left-[69.57px] top-[16.2px] w-[52.888px]" data-name="Text">
      <Icon14 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-[14px] not-italic text-[#eab308] text-[12px] top-[-0.2px]">{` +0.6%`}</p>
    </div>
  );
}

function Container88() {
  return (
    <div className="h-[42px] relative shrink-0 w-full" data-name="Container">
      <Text64 />
      <Text65 />
    </div>
  );
}

function Container87() {
  return (
    <div className="h-[62.5px] relative shrink-0 w-[131.5px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Paragraph22 />
        <Container88 />
      </div>
    </div>
  );
}

function Text66() {
  return <div className="absolute bg-[#eab308] left-[10px] rounded-[26843500px] size-[6px] top-[9.25px]" data-name="Text" />;
}

function G10() {
  return (
    <div className="bg-[#fefce8] h-[24.5px] relative rounded-[26843500px] shrink-0 w-[92.025px]" data-name="g">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Text66 />
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[22px] not-italic text-[#a16207] text-[11px] top-[4.6px] tracking-[0.55px] uppercase">Elevated</p>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex h-[62.5px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container87 />
      <G10 />
    </div>
  );
}

function V2() {
  return (
    <div className="h-[32px] overflow-clip relative shrink-0 w-full" data-name="v">
      <div className="absolute inset-[12.5%_0]" data-name="Vector">
        <div className="absolute inset-[-4.17%_-1.39%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 74.0004 26.0004">
            <path d={svgPaths.p2970ee60} id="Vector" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Container89() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start pr-[230.4px] relative size-full">
        <V2 />
      </div>
    </div>
  );
}

function Text67() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-[83.488px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[16.5px] left-0 not-italic text-[#94a3b8] text-[11px] top-[0.6px]">Updated 3h ago</p>
      </div>
    </div>
  );
}

function Icon15() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_2_652)" id="Icon">
          <path d={svgPaths.pfe5cd00} id="Vector" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p1fb38400} id="Vector_2" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10 1.33333V2.66667" id="Vector_3" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M10 13.3333V14.6667" id="Vector_4" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M1.33333 10H2.66667" id="Vector_5" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M1.33333 6H2.66667" id="Vector_6" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M13.3333 10H14.6667" id="Vector_7" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M13.3333 6H14.6667" id="Vector_8" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 1.33333V2.66667" id="Vector_9" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6 13.3333V14.6667" id="Vector_10" stroke="var(--stroke-0, #EAB308)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
        <defs>
          <clipPath id="clip0_2_652">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container91() {
  return (
    <div className="bg-[#fefce8] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon15 />
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="content-stretch flex h-[48.8px] items-center justify-between pt-[0.8px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <Text67 />
      <Container91 />
    </div>
  );
}

function Container85() {
  return (
    <div className="bg-white col-3 h-[224.9px] justify-self-stretch relative rounded-[14px] row-1 shrink-0" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[14px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start pb-[0.8px] pt-[24.8px] px-[24.8px] relative size-full">
        <Container86 />
        <Container89 />
        <Container90 />
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="gap-x-[24px] gap-y-[24px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(1,minmax(0,1fr))] h-[224.9px] relative shrink-0 w-full" data-name="Container">
      <Container71 />
      <Container78 />
      <Container85 />
    </div>
  );
}

function Section6() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[326.6px] items-start relative shrink-0 w-full" data-name="Section">
      <X6 />
      <Container70 />
    </div>
  );
}

function Paragraph23() {
  return (
    <div className="absolute h-[16.5px] left-0 top-0 w-[1104px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#0ea5e9] text-[11px] top-[0.6px] tracking-[2.2px] uppercase">08 — Components</p>
    </div>
  );
}

function Heading10() {
  return (
    <div className="absolute h-[31.2px] left-0 top-[24.5px] w-[1104px]" data-name="Heading 2">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[31.2px] left-0 not-italic text-[#0f172a] text-[24px] top-[-0.2px]">Navigation Components</p>
    </div>
  );
}

function Container92() {
  return <div className="absolute bg-[#0ea5e9] h-[2px] left-0 top-[67.7px] w-[64px]" data-name="Container" />;
}

function X7() {
  return (
    <div className="h-[69.7px] relative shrink-0 w-full" data-name="x">
      <Paragraph23 />
      <Heading10 />
      <Container92 />
    </div>
  );
}

function Paragraph24() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">Top Navbar</p>
    </div>
  );
}

function Icon16() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p37f49070} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container97() {
  return (
    <div className="bg-[#1e2a5e] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon16 />
      </div>
    </div>
  );
}

function Text68() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[79.375px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[22.5px] left-0 not-italic text-[#0f172a] text-[15px] top-[-1.4px]">AI GeoRisk</p>
      </div>
    </div>
  );
}

function Container96() {
  return (
    <div className="h-[32px] relative shrink-0 w-[123.375px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container97 />
        <Text68 />
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="h-[21px] relative shrink-0 w-[73.838px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] left-0 not-italic text-[#0ea5e9] text-[14px] top-[-0.4px]">Dashboard</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="h-[21px] relative shrink-0 w-[53.763px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#64748b] text-[14px] top-[-0.4px]">Projects</p>
      </div>
    </div>
  );
}

function Link4() {
  return (
    <div className="h-[21px] relative shrink-0 w-[60.688px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#64748b] text-[14px] top-[-0.4px]">Analytics</p>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="h-[21px] relative shrink-0 w-[39.487px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#64748b] text-[14px] top-[-0.4px]">About</p>
      </div>
    </div>
  );
}

function Container98() {
  return (
    <div className="h-[21px] relative shrink-0 w-[323.775px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[32px] items-center relative size-full">
        <Link2 />
        <Link3 />
        <Link4 />
        <Link5 />
      </div>
    </div>
  );
}

function Icon17() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p107a080} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M14 14L11.1333 11.1333" id="Vector_2" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button10() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon17 />
      </div>
    </div>
  );
}

function Button11() {
  return (
    <div className="bg-[#0ea5e9] h-[35.5px] relative rounded-[10px] shrink-0 w-[81.013px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] left-[41px] not-italic text-[13px] text-center text-white top-[8.6px]">Contact</p>
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="h-[36px] relative shrink-0 w-[129.012px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Button10 />
        <Button11 />
      </div>
    </div>
  );
}

function Navigation() {
  return (
    <div className="h-[68px] relative shrink-0 w-full" data-name="Navigation">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[24px] pr-[24.013px] relative size-full">
          <Container96 />
          <Container98 />
          <Container99 />
        </div>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="bg-white h-[69.6px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start p-[0.8px] relative size-full">
          <Navigation />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.8px] border-solid inset-0 pointer-events-none rounded-[14px]" />
    </div>
  );
}

function Container94() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[103.6px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph24 />
      <Container95 />
    </div>
  );
}

function Paragraph25() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">Top Navbar — Dark Variant</p>
    </div>
  );
}

function Icon18() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p37f49070} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container102() {
  return (
    <div className="bg-[#0ea5e9] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon18 />
      </div>
    </div>
  );
}

function Text69() {
  return (
    <div className="flex-[1_0_0] h-[22.5px] min-h-px min-w-px relative" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[22.5px] left-0 not-italic text-[15px] text-white top-[-1.4px]">AI GeoRisk Engine</p>
      </div>
    </div>
  );
}

function Container101() {
  return (
    <div className="h-[32px] relative shrink-0 w-[177.2px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Container102 />
        <Text69 />
      </div>
    </div>
  );
}

function Link6() {
  return (
    <div className="h-[21px] relative shrink-0 w-[73.838px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] left-0 not-italic text-[#38bdf8] text-[14px] top-[-0.4px]">Dashboard</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="h-[21px] relative shrink-0 w-[53.763px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#94a3b8] text-[14px] top-[-0.4px]">Projects</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="h-[21px] relative shrink-0 w-[60.688px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#94a3b8] text-[14px] top-[-0.4px]">Analytics</p>
      </div>
    </div>
  );
}

function Link9() {
  return (
    <div className="h-[21px] relative shrink-0 w-[39.487px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#94a3b8] text-[14px] top-[-0.4px]">About</p>
      </div>
    </div>
  );
}

function Container103() {
  return (
    <div className="h-[21px] relative shrink-0 w-[323.775px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[32px] items-center relative size-full">
        <Link6 />
        <Link7 />
        <Link8 />
        <Link9 />
      </div>
    </div>
  );
}

function Icon19() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p107a080} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M14 14L11.1333 11.1333" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Button12() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] relative rounded-[10px] shrink-0 size-[36px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon19 />
      </div>
    </div>
  );
}

function Button13() {
  return (
    <div className="bg-[#0ea5e9] h-[35.5px] relative rounded-[10px] shrink-0 w-[81.013px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[19.5px] left-[41px] not-italic text-[13px] text-center text-white top-[8.6px]">Contact</p>
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="h-[36px] relative shrink-0 w-[129.012px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Button12 />
        <Button13 />
      </div>
    </div>
  );
}

function Navigation1() {
  return (
    <div className="bg-[#1e2a5e] h-[68px] relative rounded-[14px] shrink-0 w-full" data-name="Navigation">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-between pl-[24px] pr-[24.012px] relative size-full">
          <Container101 />
          <Container103 />
          <Container104 />
        </div>
      </div>
    </div>
  );
}

function Container100() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[102px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph25 />
      <Navigation1 />
    </div>
  );
}

function Paragraph26() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[-0.2px] tracking-[1.2px] uppercase">Footer</p>
    </div>
  );
}

function Icon20() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p37f49070} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container110() {
  return (
    <div className="bg-[#0ea5e9] relative rounded-[10px] shrink-0 size-[32px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon20 />
      </div>
    </div>
  );
}

function Text70() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[133.2px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[22.5px] left-0 not-italic text-[15px] text-white top-[-1.4px]">AI GeoRisk Engine</p>
      </div>
    </div>
  );
}

function Container109() {
  return (
    <div className="content-stretch flex gap-[12px] h-[32px] items-center relative shrink-0 w-full" data-name="Container">
      <Container110 />
      <Text70 />
    </div>
  );
}

function Paragraph27() {
  return (
    <div className="h-[39px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#64748b] text-[13px] top-[0.6px] w-[292px] whitespace-pre-wrap">Advanced geopolitical risk analysis powered by artificial intelligence and computer vision.</p>
    </div>
  );
}

function Container108() {
  return (
    <div className="h-[79px] relative shrink-0 w-[320px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start relative size-full">
        <Container109 />
        <Paragraph27 />
      </div>
    </div>
  );
}

function Paragraph28() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#64748b] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">Platform</p>
    </div>
  );
}

function Link10() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Link">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#94a3b8] text-[13px] top-[0.6px]">Dashboard</p>
    </div>
  );
}

function Link11() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Link">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#94a3b8] text-[13px] top-[0.6px]">Analytics</p>
    </div>
  );
}

function Link12() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Link">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#94a3b8] text-[13px] top-[0.6px]">Projects</p>
    </div>
  );
}

function Link13() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Link">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#94a3b8] text-[13px] top-[0.6px]">API Docs</p>
    </div>
  );
}

function Container113() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[102px] items-start relative shrink-0 w-full" data-name="Container">
      <Link10 />
      <Link11 />
      <Link12 />
      <Link13 />
    </div>
  );
}

function Container112() {
  return (
    <div className="h-[130.5px] relative shrink-0 w-[68.662px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
        <Paragraph28 />
        <Container113 />
      </div>
    </div>
  );
}

function Paragraph29() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[#64748b] text-[11px] top-[0.6px] tracking-[1.1px] uppercase">Connect</p>
    </div>
  );
}

function Link14() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Link">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#94a3b8] text-[13px] top-[0.6px]">About</p>
    </div>
  );
}

function Link15() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Link">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#94a3b8] text-[13px] top-[0.6px]">Contact</p>
    </div>
  );
}

function Link16() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Link">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#94a3b8] text-[13px] top-[0.6px]">Privacy Policy</p>
    </div>
  );
}

function Link17() {
  return (
    <div className="h-[19.5px] relative shrink-0 w-full" data-name="Link">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#94a3b8] text-[13px] top-[0.6px]">Terms of Use</p>
    </div>
  );
}

function Container115() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[102px] items-start relative shrink-0 w-full" data-name="Container">
      <Link14 />
      <Link15 />
      <Link16 />
      <Link17 />
    </div>
  );
}

function Container114() {
  return (
    <div className="h-[130.5px] relative shrink-0 w-[85.963px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
        <Paragraph29 />
        <Container115 />
      </div>
    </div>
  );
}

function Container111() {
  return (
    <div className="h-[130.5px] relative shrink-0 w-[202.625px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[48px] items-start relative size-full">
        <Container112 />
        <Container114 />
      </div>
    </div>
  );
}

function Container107() {
  return (
    <div className="h-[163.3px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b-[0.8px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pb-[0.8px] relative size-full">
          <Container108 />
          <Container111 />
        </div>
      </div>
    </div>
  );
}

function Text71() {
  return (
    <div className="h-[18px] relative shrink-0 w-[264.45px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#475569] text-[12px] top-[-0.2px]">© 2026 AI GeoRisk Engine. All rights reserved.</p>
      </div>
    </div>
  );
}

function Icon21() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p14dc0c00} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M4 6H1.33333V14H4V6Z" id="Vector_2" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p342eb800} id="Vector_3" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link18() {
  return (
    <div className="bg-[rgba(255,255,255,0.05)] relative rounded-[10px] shrink-0 size-[36px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon21 />
      </div>
    </div>
  );
}

function Icon22() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.pe485a00} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p28ae6680} id="Vector_2" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link19() {
  return (
    <div className="bg-[rgba(255,255,255,0.05)] relative rounded-[10px] shrink-0 size-[36px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon22 />
      </div>
    </div>
  );
}

function Icon23() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p17070980} id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p120c8200} id="Vector_2" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link20() {
  return (
    <div className="bg-[rgba(255,255,255,0.05)] relative rounded-[10px] shrink-0 size-[36px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon23 />
      </div>
    </div>
  );
}

function Icon24() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d="M10 2H14V6" id="Vector" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d="M6.66667 9.33333L14 2" id="Vector_2" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
          <path d={svgPaths.p25f66900} id="Vector_3" stroke="var(--stroke-0, #64748B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33333" />
        </g>
      </svg>
    </div>
  );
}

function Link21() {
  return (
    <div className="bg-[rgba(255,255,255,0.05)] flex-[1_0_0] h-[36px] min-h-px min-w-px relative rounded-[10px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon24 />
      </div>
    </div>
  );
}

function Container117() {
  return (
    <div className="h-[36px] relative shrink-0 w-[180px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <Link18 />
        <Link19 />
        <Link20 />
        <Link21 />
      </div>
    </div>
  );
}

function Container116() {
  return (
    <div className="h-[36px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between relative size-full">
          <Text71 />
          <Container117 />
        </div>
      </div>
    </div>
  );
}

function Container106() {
  return (
    <div className="bg-[#0f172a] h-[311.3px] relative rounded-[14px] shrink-0 w-full" data-name="Container">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start pt-[40px] px-[32px] relative size-full">
          <Container107 />
          <Container116 />
        </div>
      </div>
    </div>
  );
}

function Container105() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[345.3px] items-start relative shrink-0 w-full" data-name="Container">
      <Paragraph26 />
      <Container106 />
    </div>
  );
}

function Container93() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[614.9px] items-start relative shrink-0 w-full" data-name="Container">
      <Container94 />
      <Container100 />
      <Container105 />
    </div>
  );
}

function Section7() {
  return (
    <div className="content-stretch flex flex-col gap-[32px] h-[716.6px] items-start relative shrink-0 w-full" data-name="Section">
      <X7 />
      <Container93 />
    </div>
  );
}

function Paragraph30() {
  return (
    <div className="h-[16.5px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[16.5px] left-[551.76px] not-italic text-[#94a3b8] text-[11px] text-center top-[0.6px] tracking-[1.1px] uppercase">AI GeoRisk Engine — Design System v1.0 — February 2026</p>
    </div>
  );
}

function Container118() {
  return (
    <div className="content-stretch flex flex-col h-[81.3px] items-start pt-[32.8px] relative shrink-0 w-full" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-solid border-t-[0.8px] inset-0 pointer-events-none" />
      <Paragraph30 />
    </div>
  );
}

function Container4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[64px] h-[4692.7px] items-start left-[183.6px] pt-[48px] px-[24px] top-[306.8px] w-[1152px]" data-name="Container">
      <Section />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
      <Container118 />
    </div>
  );
}

export default function UiKitForAiGeoRiskEngine() {
  return (
    <div className="bg-[#f8f9fa] relative size-full" data-name="UI Kit for AI GeoRisk Engine">
      <Container />
      <Container4 />
    </div>
  );
}