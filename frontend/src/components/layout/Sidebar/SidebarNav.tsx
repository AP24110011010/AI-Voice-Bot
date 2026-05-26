"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import * as Icons from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { type NavItem } from "./nav-items";

interface SidebarNavProps {
  collapsed: boolean;
  active: string;
  onSelect: (id: string) => void;
  items: NavItem[];
  title?: string;
}

export default function SidebarNav({
  collapsed,
  active,
  onSelect,
  items,
  title,
}: SidebarNavProps) {
  return (
    <div className="space-y-0.5">
      <AnimatePresence>
        {!collapsed && title && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-2.5 mb-1.5 text-[10px] font-medium text-muted-foreground uppercase tracking-widest"
          >
            {title}
          </motion.p>
        )}
      </AnimatePresence>

      {items.map((item) => {
        const isActive = active === item.id;
        // Dynamically resolve icon component
        const IconComponent = (Icons as any)[item.iconName] || Icons.HelpCircle;

        return (
          <Link
            key={item.id}
            href={item.href}
            onClick={() => onSelect(item.id)}
            className={`
              group relative flex items-center gap-2.5 px-2.5 py-2 rounded-lg
              text-sm transition-all duration-200
              ${isActive
                ? "bg-primary/10 text-primary font-medium"
                : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }
            `}
          >
            {isActive && (
              <motion.div
                layoutId="sidebar-active"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-[2.5px] h-4 rounded-r-full bg-primary"
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
              />
            )}

            <span className="flex-shrink-0">
              <IconComponent size={18} />
            </span>

            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  transition={{ duration: 0.15 }}
                  className="truncate text-[13px]"
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>

            {!collapsed && item.badge && (
              <Badge variant={item.badgeVariant} className="ml-auto text-[9px] h-[18px] px-1.5">
                {item.badge}
              </Badge>
            )}

            {collapsed && item.badge && (
              <span className="absolute top-1 right-1.5 w-1.5 h-1.5 rounded-full bg-primary" />
            )}
          </Link>
        );
      })}
    </div>
  );
}
