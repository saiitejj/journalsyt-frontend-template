import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', uv: 100000 }, { name: 'Feb', uv: 102000 },
  { name: 'Mar', uv: 108000 }, { name: 'Apr', uv: 105000 },
  { name: 'May', uv: 115000 }, { name: 'Jun', uv: 121000 },
  { name: 'Jul', uv: 120000 }, { name: 'Aug', uv: 125000 },
  { name: 'Sept', uv: 140000 },
];

const AreaChartCard = () => {
  return (
    <div className="bg-[#161a27] p-6 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Equity Growth Curve</h3>
      <div style={{ width: '100%', height: 250 }}>
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <defs>
              <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#82ca9d" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="#888888" />
            <YAxis stroke="#888888" domain={['dataMin', 'dataMax']} />
            <Tooltip contentStyle={{ backgroundColor: '#222738', borderColor: '#444' }}/>
            <Area type="monotone" dataKey="uv" stroke="#82ca9d" fillOpacity={1} fill="url(#colorUv)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AreaChartCard;