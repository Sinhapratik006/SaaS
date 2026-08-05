import {
  LayoutDashboard, Youtube, MessageSquare, Linkedin, Sparkles,
  Settings as SettingsIcon,
} from "lucide-react";

export const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/youtube", label: "Channel analyzer", icon: Youtube },
  { href: "/reddit", label: "Reddit drafts", icon: MessageSquare },
  { href: "/linkedin", label: "Cold DMs", icon: Linkedin },
  { href: "/tools", label: "All tools", icon: Sparkles },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
];
