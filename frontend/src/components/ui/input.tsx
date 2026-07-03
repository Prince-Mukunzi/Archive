export function Input({
  placeholder,
  value,
  onChange,
  className,
}: {
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`w-full border-2 border-black py-2 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-black focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-colors duration-300 ${className}`}
    />
  );
}
