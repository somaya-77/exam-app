interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav className="bg-white h-12.5 p-4 text-sm text-gray-text flex gap-2">
      {items.map((item, i) => {
        const isLast = i === items.length - 1; 
        const isSingle = items.length === 1; 

        return (
          <span key={i}>
            {item.href && !isLast ? (
              <a href={item.href} className="hover:underline">
                {item.label}
              </a>
            ) : (
              <span className={isSingle ? "text-accent" : "text-primary"}>
                {item.label}
              </span>
            )}
            {i < items.length - 1 && " / "}
          </span>
        );
      })}
    </nav>
  );
}
