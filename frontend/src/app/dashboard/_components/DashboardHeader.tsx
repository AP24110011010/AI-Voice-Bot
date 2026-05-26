"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardHeader() {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.div
      className="flex flex-col md:flex-row md:items-end md:justify-between gap-4"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div>
        <p className="text-[11px] text-muted-foreground font-medium mb-1">{today}</p>
        <h1 className="text-xl md:text-2xl font-bold text-foreground tracking-tight">
          Welcome back, Shannon
        </h1>
        <p className="text-[13px] text-muted-foreground mt-1 max-w-md leading-relaxed">
          Your AI agents handled <span className="text-chart-1 font-semibold">184 calls</span> today.
          You have <span className="text-foreground font-medium">12 follow-ups</span> and{" "}
          <span className="text-chart-2 font-semibold">3 new deals</span> to review.
        </p>
      </div>

      <motion.div
        className="flex items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        <Button variant="outline" size="sm" className="text-[12px]">
          Export
        </Button>
        <Button size="sm" className="text-[12px] gap-1.5">
          View Pipeline
          <ArrowUpRight size={12} />
        </Button>
      </motion.div>
    </motion.div>
  );
}
