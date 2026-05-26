"use client";

import PageContainer from "@/components/layout/PageContainer";
import DashboardHeader from "./_components/DashboardHeader";
import StatsGrid from "./_components/StatsGrid";
import PerformanceSection from "./_components/PerformanceSection";
import DealsActivitySection from "./_components/DealsActivitySection";

export default function DashboardPage() {
  return (
    <PageContainer>
      <DashboardHeader />
      <StatsGrid />
      <PerformanceSection />
      <DealsActivitySection />
    </PageContainer>
  );
}