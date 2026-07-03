import type { LucideIcon } from "lucide-react";

export function StatsCard({
  title,
  subtitle,
  description,
  className,
  accentColor,
  Icon,
  children,
}: {
  title: string;
  subtitle: string | number;
  description: string;
  className?: string;
  accentColor?: string;
  Icon?: LucideIcon;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`relative flex flex-col space-y-4 px-6 py-8 bg-white border-2 border-black 
      shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] 
      transition-all duration-200 overflow-hidden ${className ?? ""}`}
    >
      <div
        className={`absolute left-0 top-0 bottom-0 w-1.5 ${accentColor ?? "bg-black"}`}
      />
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-bold uppercase tracking-wider">{title}</h2>
        {Icon && <Icon size={18} strokeWidth={2.5} className="text-gray-400" />}
      </div>
      <div className="flex items-end space-x-2">
        <span className="text-5xl font-black leading-none">{subtitle}</span>
        <p className="text-sm font-medium text-gray-600 pb-1">{description}</p>
      </div>
      {children}
    </div>
  );
}
