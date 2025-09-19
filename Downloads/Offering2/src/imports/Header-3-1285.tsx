import svgPaths from "./svg-61u6jestkc";

function LogoVmsRow() {
  return (
    <div className="h-6 relative shrink-0 w-[147px]" data-name="Logo-VMS-Row">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 147 24">
        <g id="Logo-VMS-Row">
          <path d={svgPaths.p35ff6d00} fill="var(--fill-0, #111111)" id="vmslogo" />
          <path d={svgPaths.p2afc100} fill="var(--fill-0, #111111)" id="vmslogo_2" />
        </g>
      </svg>
    </div>
  );
}

function Breadcrumb() {
  return (
    <div className="content-stretch flex font-['Inter:Medium',_sans-serif] font-medium gap-2.5 items-center justify-start leading-[0] not-italic relative shrink-0 text-[#707070] text-[16px] text-nowrap tracking-[-0.4px]" data-name="Breadcrumb">
      <div className="relative shrink-0">
        <p className="leading-[1.4] text-nowrap whitespace-pre">/</p>
      </div>
      <div className="relative shrink-0">
        <p className="leading-[1.4] text-nowrap whitespace-pre">Offering</p>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#eeeeee] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex gap-2.5 items-center justify-start px-[30px] py-[13px] relative w-full">
          <LogoVmsRow />
          <Breadcrumb />
        </div>
      </div>
    </div>
  );
}

function IconArrowline() {
  return (
    <div className="relative shrink-0 size-4" data-name="Icon / arrowline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / arrowline">
          <path d={svgPaths.p130a0c00} id="Vector 34" stroke="var(--stroke-0, #111111)" />
        </g>
      </svg>
    </div>
  );
}

function ButtonIcon() {
  return (
    <div className="bg-white box-border content-stretch flex gap-2.5 items-center justify-start p-[10px] relative rounded-[2px] shrink-0" data-name="Button / Icon">
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <IconArrowline />
    </div>
  );
}

function ButtonPrimary() {
  return (
    <div className="bg-[#152a8c] box-border content-stretch flex gap-2.5 items-center justify-start px-5 py-2 relative rounded-[2px] shrink-0" data-name="Button / Primary">
      <div className="font-['Inter:Regular',_sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white tracking-[-0.35px]">
        <p className="leading-[1.4] whitespace-pre">Request</p>
      </div>
    </div>
  );
}

function IconSharenetwork() {
  return (
    <div className="relative shrink-0 size-4" data-name="Icon / Sharenetwork">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon / Sharenetwork">
          <g id="Group 5">
            <path d={svgPaths.p56d2b80} id="Ellipse 7" stroke="var(--stroke-0, #111111)" />
            <circle cx="11.6667" cy="12.3333" id="Ellipse 8" r="1.83333" stroke="var(--stroke-0, #111111)" />
            <path d={svgPaths.p12cb0900} id="Ellipse 9" stroke="var(--stroke-0, #111111)" />
            <line id="Line 15" stroke="var(--stroke-0, #111111)" x1="5.72265" x2="9.72265" y1="6.91731" y2="4.25064" />
            <line id="Line 16" stroke="var(--stroke-0, #111111)" transform="matrix(0.83205 0.5547 0.5547 -0.83205 6 9.33333)" x2="4.8074" y1="-0.5" y2="-0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function ButtonIcon1() {
  return (
    <div className="bg-white box-border content-stretch flex gap-2.5 items-center justify-start p-[10px] relative rounded-[2px] shrink-0" data-name="Button / Icon">
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[2px]" />
      <IconSharenetwork />
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex gap-2.5 items-center justify-start relative shrink-0" data-name="Button">
      <ButtonPrimary />
      <ButtonIcon1 />
    </div>
  );
}

function SubNavigation() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Sub Navigation">
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex gap-5 items-center justify-start p-[20px] relative w-full">
          <ButtonIcon />
          <div className="basis-0 font-['Inter:Semi_Bold',_sans-serif] font-semibold grow leading-[0] min-h-px min-w-px not-italic relative shrink-0 text-[#111111] text-[16px] tracking-[-0.4px]">
            <p className="leading-[1.4]">Live Seamlessly, Even at Sea - with Oceanlife</p>
          </div>
          <Button />
        </div>
      </div>
    </div>
  );
}

export default function Header1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-start relative size-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#cccccc] border-[0px_0px_1px] border-solid bottom-[-1px] left-0 pointer-events-none right-0 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.1)] top-0" />
      <Header />
      <SubNavigation />
    </div>
  );
}