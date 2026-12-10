import Link from "next/link";
import { FaChevronRight } from "react-icons/fa";

// Visible breadcrumb trail — pairs with the BreadcrumbList JSON-LD each
// page emits separately. `items` is an ordered array of
// { label, href? } — the last item has no href (it's the current page).
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="bg-bg border-b border-primary/8 py-3">
      <div className="container mx-auto px-4 max-w-7xl">
        <ol className="flex items-center gap-2 text-xs sm:text-sm list-none m-0 p-0 flex-wrap">
          {items.map((item, i) => {
            const isLast = i === items.length - 1;
            return (
              <li key={item.label} className="flex items-center gap-2">
                {i > 0 && <FaChevronRight className="text-text-muted/50" size={9} aria-hidden="true" />}
                {isLast || !item.href ? (
                  <span className="font-semibold text-primary-dark" aria-current="page">
                    {item.label}
                  </span>
                ) : (
                  <Link href={item.href} className="text-text-muted hover:text-primary font-medium no-underline">
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
