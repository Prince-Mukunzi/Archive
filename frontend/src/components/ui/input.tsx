export function Input({
  placeholder,
  className,
}: {
  placeholder: string;
  className?: string;
}) {
  return (
    <input
      type="text"
      className={`border border-gray-300 rounded-lg px-4 py-2 ${className}`}
      placeholder={placeholder}
    />
  );
}
