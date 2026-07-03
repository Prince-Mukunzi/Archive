import type { LucideIcon } from "lucide-react";

export default function Button({
  text,
  Icon,
  onClick,
  className,
  disabled,
}: {
  text: string;
  Icon: LucideIcon;
  onClick: () => void;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center space-x-2 bg-white border-2 border-black 
      ${disabled ? "opacity-50 cursor-not-allowed shadow-none" : "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]"} 
      transition-all font-bold px-6 py-3 cursor-pointer ${className ?? ""}`}
    >
      <Icon size={20} />
      <span>{text}</span>
    </button>
  );
}
