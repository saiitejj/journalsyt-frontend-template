import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', value: 8000 },
  { name: 'Tue', value: 6000 },
  { name: 'Wed', value: 10000 },
  { name: 'Thu', value: -4000 },
  { name: 'Fri', value: 12000 },
  { name: 'Sat', value: 9000 },
  { name: 'Sun', value: 0 },
];

const BarChartCard = () => {
  return (
    <div className="bg-[#161a27] p-6 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Daily Net P&L</h3>
      <div style={{ width: '100%', height: 250 }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <XAxis dataKey="name" stroke="#888888" />
            <YAxis stroke="#888888" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#222738',
                borderColor: '#444'
              }}
              cursor={{ fill: 'rgba(130, 202, 157, 0.1)' }}
            />
            <Bar dataKey="value" fill="#82ca9d" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BarChartCard;