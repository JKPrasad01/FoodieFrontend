export default function IconButton({
  children,
  onClick,
  className = "",
  size = "md",
  ...rest
}) {
  const sizes = {
    sm: "p-1 text-sm",
    md: "p-2 text-base",
    lg: "p-3 text-lg",
  };

  return (
    <button
      onClick={onClick}
      className={`rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
