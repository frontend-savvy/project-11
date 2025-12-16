import Link from "next/link";

type Link = {
  id: number;
  label: string;
  href: string;
};

type LinksColumn = {
  id: number;
  title: string;
  links: Link[];
};

const columns: LinksColumn[] = [
  {
    id: 1,
    title: "Learning",
    links: [
      { id: 1, label: "Courses", href: "/courses" },
      { id: 2, label: "Mentors", href: "/mentors" },
      { id: 3, label: "Certifications", href: "/certifications" },
      { id: 4, label: "Blog", href: "/blog" },
    ],
  },
  {
    id: 2,
    title: "Company",
    links: [
      { id: 1, label: "About", href: "/about" },
      { id: 2, label: "Careers", href: "/careers" },
      { id: 3, label: "Press", href: "/press" },
      { id: 4, label: "Partners", href: "/partners" },
    ],
  },
  {
    id: 3,
    title: "Legal",
    links: [
      { id: 1, label: "Privacy", href: "/privacy" },
      { id: 2, label: "Terms", href: "/terms" },
      { id: 3, label: "Cookies", href: "/cookies" },
      { id: 4, label: "Security", href: "/security" },
    ],
  },
];

export default function LinksSection() {
  return (
    <>
      {columns.map((column) => (
        <div key={column.id}>
          <h4 className="font-semibold text-foreground mb-3">{column.title}</h4>
          <ul className="space-y-2">
            {column.links.map((link) => (
              <li key={link.id}>
                <Link
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm block py-1"
                  href={link.href}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
