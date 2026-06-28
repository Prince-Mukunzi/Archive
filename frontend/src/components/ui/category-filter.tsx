export function CategoryFilter({
  text,
  className,
  onClick,
}: {
  text: string;
  className?: string;
  onClick: () => void;
}) {
  return (
    <span
      className={`cursor-pointer bg-white border-2 border-black 
       transition-all font-bold px-3.5 py-1.5 text-xs duration-200 ${className}`}
      onClick={onClick}
    >
      {text}
    </span>
  );
}
