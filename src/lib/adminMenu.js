import {
  Briefcase,
  FolderKanban,
  Images,
  Inbox,
  LayoutDashboard,
  MessageSquareQuote,
  Newspaper,
  Package,
  HelpCircle,
  Tag,
  UserPlus,
  Users,
} from "lucide-react";

export const adminMenu = [
  { key: "dashboard", label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { key: "services", label: "Services", href: "/admin/services", icon: Briefcase },
  { key: "projects", label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { key: "team", label: "Team", href: "/admin/team", icon: Users },
  { key: "blogs", label: "Blogs", href: "/admin/blogs", icon: Newspaper },
  { key: "products", label: "Products", href: "/admin/products", icon: Package },
  { key: "testimonials", label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareQuote },
  { key: "faqs", label: "FAQs", href: "/admin/faqs", icon: HelpCircle },
  { key: "pricing", label: "Pricing", href: "/admin/pricing", icon: Tag },
  { key: "gallery", label: "Gallery", href: "/admin/gallery", icon: Images },
  { key: "messages", label: "Messages", href: "/admin/messages", icon: Inbox },
  { key: "subscribers", label: "Subscribers", href: "/admin/subscribers", icon: UserPlus },
];
