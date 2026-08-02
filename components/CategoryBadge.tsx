import { resolveCategoryStyle } from "@/lib/categoryStyle";
import type { CategoryEntry } from "@/types/content";

export default function CategoryBadge({
  name,
  categories,
  className = "",
}: {
  name: string;
  categories: CategoryEntry[];
  className?: string;
}) {
  const { color, icon } = resolveCategoryStyle(categories, name);

  return (
    <span
      className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] ${className}`}
      style={{ backgroundColor: `${color}1A`, color }}
    >
      {icon && <span aria-hidden>{icon}</span>}
      {name}
    </span>
  );
}
