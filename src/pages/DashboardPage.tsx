import { Bell, Calendar, Moon } from "lucide-react";
import StatsCard from "../components/StatsCard";
import BarChartCard from "../components/BarChartCard";
import AreaChartCard from "../components/AreaChartCard";
import TradesTable from "../components/TradeTables";
import CalendarCard from "../components/CalendarCard";

const DashboardPage = () => {
  return (
    <div className="flex flex-col gap-8">
      {/* 1. Header Section */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-400">Good Morning, Alex</p>
        </div>
        <div className="flex items-center gap-6">
          <Bell className="w-6 h-6 cursor-pointer text-gray-400 hover:text-white" />
          <Calendar className="w-6 h-6 cursor-pointer text-gray-400 hover:text-white" />
          <Moon className="w-6 h-6 cursor-pointer text-gray-400 hover:text-white" />
        </div>
      </header>

      {/* 2. Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        
        {/* Left and Center Columns */}
        <div className="lg:col-span-3 flex flex-col gap-8">
          {/* Stats Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              <StatsCard title="Today's Net P&L" value="+$8450.0" change="8.45%" changeType="increase" description="Total increment in Profit" />
              <StatsCard title="Win Rate" value="65%" change="+12%" changeType="increase" description="from last session" />
              {/* Add the other two stats cards here if you wish */}
          </div>
          
          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <BarChartCard />
            <AreaChartCard />
          </div>

          {/* Trades Table */}
          <TradesTable />
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 flex flex-col gap-8">
            <CalendarCard />
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;