export default function Button({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center font-medium rounded-lg transition focus:outline-none";

  const variants = {
    primary: "bg-orange-500 text-white hover:bg-orange-600",
    outline: "border border-orange-500 text-orange-500 hover:bg-orange-50",
    ghost: "text-gray-700 hover:bg-gray-100",
    danger: "bg-red-500 text-white hover:bg-red-600",
  };

  const sizes = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-5 py-3 text-base",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
