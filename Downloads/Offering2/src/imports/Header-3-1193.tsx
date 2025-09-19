import svgPaths from "./svg-27y2q2plr4";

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

function SubNavigation() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Sub Navigation">
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex items-center justify-start p-[20px] relative w-full">
          <ButtonIcon />
        </div>
      </div>
    </div>
  );
}

export default function Header1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-start relative size-full" data-name="Header">
      <Header />
      <SubNavigation />
    </div>
  );
}