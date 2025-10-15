import React, { useState, useEffect, ReactNode } from 'react';
import { motion, useSpring, AnimatePresence, useTransform } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { InfoIcon, RupeeIcon } from './Icons';

const Tooltip: React.FC<{ text: string; children: ReactNode }> = ({ text, children }) => {
  return (
    <div className="relative flex items-center group">
      {children}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2 bg-brand-secondary text-white text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none">
        {text}
      </div>
    </div>
  );
};

const AnimatedNumber: React.FC<{ value: number }> = ({ value }) => {
  const spring = useSpring(value, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (v) => Math.round(v).toLocaleString('en-IN'));

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  return <motion.span>{display}</motion.span>;
};


const DashboardPage: React.FC = () => {
    const [adSpend, setAdSpend] = useState(50000);
    const [conversionLift, setConversionLift] = useState(25);
    const [avgSaleValue, setAvgSaleValue] = useState(15000);

    const [revenue, setRevenue] = useState(0);
    const [profit, setProfit] = useState(0);
    const [roi, setRoi] = useState(0);

    useEffect(() => {
        const VISITORS = 20000; // Monthly visitors
        const BASELINE_CONVERSION = 0.02; // 2%

        const newConversionRate = BASELINE_CONVERSION * (1 + conversionLift / 100);
        const baselineSales = VISITORS * BASELINE_CONVERSION;
        const newSales = VISITORS * newConversionRate;
        const additionalSales = newSales - baselineSales;
        
        const calculatedRevenue = additionalSales * avgSaleValue;
        const calculatedProfit = calculatedRevenue - adSpend;
        const calculatedRoi = adSpend > 0 ? (calculatedProfit / adSpend) * 100 : 0;

        setRevenue(calculatedRevenue);
        setProfit(calculatedProfit);
        setRoi(calculatedRoi);

    }, [adSpend, conversionLift, avgSaleValue]);

    const chartData = [
      {
        name: 'Financial Metrics',
        'Ad Spend': adSpend,
        'Profit': profit,
      },
    ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-5xl mx-auto p-4 md:p-8 bg-brand-secondary/40 rounded-2xl shadow-2xl border border-brand-secondary"
    >
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-brand-text mb-2">ROI Calculator</h1>
        <p className="text-brand-text-secondary max-w-2xl mx-auto">
          Estimate the potential return on investment by implementing GemGlow's Virtual Try-On feature.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12">
        {/* Input Controls */}
        <div className="space-y-6 bg-brand-secondary p-6 rounded-lg">
            <div>
                <label className="flex items-center justify-between text-lg font-semibold mb-2">
                    <div className="flex items-center gap-2">
                        Monthly Ad Spend
                        <Tooltip text="Your estimated monthly spending on marketing and advertising to attract customers.">
                            <InfoIcon className="w-4 h-4 text-brand-text-secondary" />
                        </Tooltip>
                    </div>
                    <span className="text-brand-accent font-bold">₹{adSpend.toLocaleString('en-IN')}</span>
                </label>
                <input type="range" min="10000" max="500000" step="5000" value={adSpend} onChange={(e) => setAdSpend(Number(e.target.value))} className="w-full h-2 bg-brand-primary rounded-lg appearance-none cursor-pointer accent-brand-accent"/>
            </div>
            <div>
                <label className="flex items-center justify-between text-lg font-semibold mb-2">
                    <div className="flex items-center gap-2">
                    Conversion Rate Lift
                        <Tooltip text="The percentage increase in sales conversions you anticipate from using the virtual try-on feature.">
                            <InfoIcon className="w-4 h-4 text-brand-text-secondary" />
                        </Tooltip>
                    </div>
                    <span className="text-brand-accent font-bold">{conversionLift}%</span>
                </label>
                <input type="range" min="5" max="100" step="1" value={conversionLift} onChange={(e) => setConversionLift(Number(e.target.value))} className="w-full h-2 bg-brand-primary rounded-lg appearance-none cursor-pointer accent-brand-accent"/>
            </div>
            <div>
                <label className="flex items-center justify-between text-lg font-semibold mb-2">
                     <div className="flex items-center gap-2">
                        Average Sale Value
                        <Tooltip text="The average value of a single transaction or sale in your jewelry store.">
                            <InfoIcon className="w-4 h-4 text-brand-text-secondary" />
                        </Tooltip>
                    </div>
                    <span className="text-brand-accent font-bold">₹{avgSaleValue.toLocaleString('en-IN')}</span>
                </label>
                <input type="range" min="5000" max="100000" step="1000" value={avgSaleValue} onChange={(e) => setAvgSaleValue(Number(e.target.value))} className="w-full h-2 bg-brand-primary rounded-lg appearance-none cursor-pointer accent-brand-accent"/>
            </div>
        </div>
        
        {/* Output Display */}
        <div className="space-y-4">
            <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.2}} className="bg-brand-secondary p-6 rounded-lg text-center">
                <h3 className="text-sm font-medium text-brand-text-secondary uppercase tracking-wider">Estimated Additional Revenue</h3>
                <p className="text-4xl font-black text-brand-text mt-2 flex items-center justify-center">
                    <RupeeIcon className="w-8 h-8 mr-1" />
                    <AnimatedNumber value={revenue} />
                </p>
            </motion.div>
             <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.3}} className="bg-brand-secondary p-6 rounded-lg text-center">
                <h3 className="text-sm font-medium text-brand-text-secondary uppercase tracking-wider">Profit</h3>
                <p className={`text-4xl font-black mt-2 flex items-center justify-center ${profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    <RupeeIcon className="w-8 h-8 mr-1" />
                    <AnimatedNumber value={profit} />
                </p>
            </motion.div>
             <motion.div initial={{opacity: 0, y: 10}} animate={{opacity: 1, y: 0}} transition={{delay: 0.4}} className="bg-brand-accent p-6 rounded-lg text-center">
                <h3 className="text-sm font-medium text-brand-primary uppercase tracking-wider">Return on Investment (ROI)</h3>
                <p className="text-4xl font-black text-brand-primary mt-2">
                    <AnimatePresence mode="wait">
                         <motion.span
                            key={Math.round(roi)}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="inline-block"
                        >
                            {Math.round(roi)}%
                        </motion.span>
                    </AnimatePresence>
                </p>
            </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-12 bg-brand-secondary p-6 rounded-lg"
      >
        <h2 className="text-xl font-bold text-center mb-4 text-brand-text">Financial Overview</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={chartData}
            margin={{
              top: 5,
              right: 20,
              left: 30,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="name" stroke="#a0a0a0" />
            <YAxis
              stroke="#a0a0a0"
              tickFormatter={(value) =>
                `₹${new Intl.NumberFormat('en-IN', {
                  notation: 'compact',
                  compactDisplay: 'short',
                }).format(value)}`
              }
            />
            <Tooltip
              cursor={{ fill: 'rgba(212, 175, 55, 0.1)' }}
              contentStyle={{
                backgroundColor: '#1a1a1a',
                border: '1px solid #4a4a4a',
                borderRadius: '0.5rem',
              }}
              labelStyle={{ color: '#f0f0f0', fontWeight: 'bold' }}
              itemStyle={{ fontWeight: 'normal' }}
              formatter={(value: number, name: string) => [`₹${value.toLocaleString('en-IN')}`, name]}
            />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Bar dataKey="Ad Spend" fill="#8884d8" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Profit" fill={profit >= 0 ? '#4ade80' : '#f87171'} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
};

export default DashboardPage;