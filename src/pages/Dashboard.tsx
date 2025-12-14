import { DashboardContent, DashboardHeader, GraphSection, HistorySection, Main, StatisticSection } from "@/components";

const Dashboard: React.FC = () => {
  return (
    <Main>
      <DashboardHeader />
      <DashboardContent>
        <StatisticSection />
        <GraphSection />
        <HistorySection />
      </DashboardContent>
    </Main>
  );
};

export default Dashboard;
