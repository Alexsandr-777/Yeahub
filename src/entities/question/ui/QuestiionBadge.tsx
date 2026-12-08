interface TypeQuestiionBadge {
  label: string;
  value?: number;
}
export function QuestiionBadge({ label, value }: TypeQuestiionBadge) {
  return (
    <>
      <div className="flex items-center gap-3 rounded-lg py-1.5 px-2.5 bg-[#F8F8F8] ">
        <span className=" text-sm text-[#303030] font-semibold leading-[1.2]">
          {label}
        </span>
        <span className="rounded-sm  py-0.5 px-1 bg-[#6A0BFF] text-sm text-[#FFFFFF] font-semibold leading-[1.2] ">
          {value}
        </span>
      </div>
    </>
  );
}
