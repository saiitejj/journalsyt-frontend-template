const tradesData = [
  { date: '27.08.2025', symbol: 'MES', side: 'Buy', netPL: 3400.00 },
  { date: '28.08.2025', symbol: 'MES', side: 'Sell', netPL: -3400.00 },
  { date: '29.08.2025', symbol: 'MES', side: 'Buy', netPL: 3400.00 },
  { date: '30.08.2025', symbol: 'MES', side: 'Sell', netPL: -3400.00 },
  { date: '27.08.2025', symbol: 'MES', side: 'Buy', netPL: 3400.00 },
];

const TradesTable = () => {
    return (
        <div className="bg-[#161a27] p-6 rounded-lg">
            <h3 className="text-lg font-semibold mb-4">Recent Trade</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-gray-400 text-sm border-b border-gray-700">
                            <th className="py-2 px-4 font-normal">Close Date</th>
                            <th className="py-2 px-4 font-normal">Symbol</th>
                            <th className="py-2 px-4 font-normal">Side</th>
                            <th className="py-2 px-4 font-normal text-right">Net P&L</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tradesData.map((trade, index) => (
                            <tr key={index} className="border-b border-gray-800 last:border-b-0">
                                <td className="py-3 px-4">{trade.date}</td>
                                <td className="py-3 px-4">{trade.symbol}</td>
                                <td className={`py-3 px-4 ${trade.side === 'Buy' ? 'text-green-500' : 'text-red-500'}`}>
                                    {trade.side === 'Buy' ? '▲' : '▼'} {trade.side}
                                </td>
                                <td className={`py-3 px-4 text-right font-medium ${trade.netPL > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                    ${trade.netPL.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default TradesTable;