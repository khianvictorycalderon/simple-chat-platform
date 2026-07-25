import { initials } from "../misc";

interface AvatarProps {
  user: { firstName: string; lastName: string; deleted?: boolean };
  size?: "sm" | "md" | "lg";
}

const sizeStyles: Record<string, string> = {
  sm: "h-9 w-9 text-xs",
  md: "h-11 w-11 text-sm",
  lg: "h-16 w-16 text-lg",
};

export default function Avatar({ user, size = "md" }: AvatarProps) {
  return (
    <div
      className={`
        ${sizeStyles[size]}
        shrink-0 rounded-full
        flex items-center justify-center
        font-bold text-white
        ${user.deleted
          ? "bg-neutral-700/70 border border-neutral-600"
          : "bg-red-600/80 border border-red-500/60"}
      `}
    >
      {user.deleted ? "?" : initials(user)}
    </div>
  );
}
