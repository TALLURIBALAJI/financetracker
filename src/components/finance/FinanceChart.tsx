import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

export const FinanceChart = () => {
  const data = [
    {
      month: 'Aug',
      income: 5200,
      expenses: 3800,
      savings: 1400,
    },
    {
      month: 'Sep',
      income: 5200,
      expenses: 4100,
      savings: 1100,
    },
    {
      month: 'Oct',
      income: 5400,
      expenses: 3900,
      savings: 1500,
    },
    {
      month: 'Nov',
      income: 5200,
      expenses: 4200,
      savings: 1000,
    },
    {
      month: 'Dec',
      income: 5600,
      expenses: 4500,
      savings: 1100,
    },
    {
      month: 'Jan',
      income: 5200,
      expenses: 3850,
      savings: 1350,
    },
  ];

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            className="text-muted-foreground text-sm"
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            className="text-muted-foreground text-sm"
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip
            content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-card border border-border rounded-lg shadow-elevated p-3">
                    <p className="font-medium mb-2">{label}</p>
                    {payload.map((entry, index) => (
                      <p key={index} style={{ color: entry.color }} className="text-sm">
                        {entry.name}: ${entry.value?.toLocaleString()}
                      </p>
                    ))}
                  </div>
                );
              }
              return null;
            }}
          />
          <Legend />
          <Area
            type="monotone"
            dataKey="income"
            stackId="1"
            stroke="hsl(var(--income))"
            fill="hsl(var(--income))"
            fillOpacity={0.8}
            name="Income"
          />
          <Area
            type="monotone"
            dataKey="expenses"
            stackId="2"
            stroke="hsl(var(--expense))"
            fill="hsl(var(--expense))"
            fillOpacity={0.8}
            name="Expenses"
          />
          <Area
            type="monotone"
            dataKey="savings"
            stackId="3"
            stroke="hsl(var(--savings))"
            fill="hsl(var(--savings))"
            fillOpacity={0.8}
            name="Savings"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};