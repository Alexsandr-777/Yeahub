import { Settings } from "lucide-react";

export function Header() {
  return (
    <header
      className="flex items-center justify-end py-3.5 px-4 border-b
     border-border bg-background-secondary sticky top-0 shrink-0 z-10"
    >
      <div className="flex items-center gap-4">
        <button className="p-2 cursor-pointer ">
          <Settings className="size-5 rounded-[5px] stroke-[1.5]" />
        </button>
        <span>USER</span>
        <div className="w-9.5 h-9.5 bg-amber-800 rounded-xl"></div>
      </div>
    </header>
  );
}
