import type { FC } from 'react';

interface StatsCardProps {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease';
  description: string;
}

const StatsCard: FC<StatsCardProps> = ({ title, value, change, changeType, description }) => {
  const isIncrease = changeType === 'increase';
  
  return (
    <div className="bg-[#161a27] p-4 rounded-lg flex flex-col gap-2">
      <p className="text-sm text-gray-400">{title}</p>
      <div className="flex items-baseline gap-2">
        <h2 className="text-2xl font-semibold">{value}</h2>
        <span 
          // Use backticks `` for template literals
          className={`text-sm font-medium ${isIncrease ? 'text-green-500' : 'text-red-500'}`}
        >
          {/* I've also added the arrow back from the design */}
          {isIncrease ? '▲' : '▼'} {change}
        </span>
      </div>
      <p className="text-xs text-gray-500">{description}</p>
    </div>
  );
};

export default StatsCard;