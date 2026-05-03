import React from "react";

const data = {
  monthDisplay: "May 2026",
  dailyDialTarget: 75,
  projectedActualAdvance: 7000,
  projectedAdvance: 9500,
  issuedGoalProgress: 0.62,
  goalIssuedPremium: 20000,
  totalActualPremium: 12400,
  totalActualAdvance: 4300,
  netActualAdvance: 3900,
  totalSubmittedPremium: 18000,
  projectedSubmittedPremium: 26000,
  totalExpectedAdvance: 6800,
  totalCommission: 9100,
  totalChargebackPolicies: 1,
  totalChargebackAmount: 600,
  monthlyChargebackRate: 0.08,
  totalDials: 750,
  totalContacts: 140,
  totalPresentations: 42,
  totalSales: 9,
  dialContactRate: 0.187,
  contactPresentationRate: 0.3,
  presentationSaleRate: 0.214,
  earningsPerDial: 5.2,
  avgAdvancePerSale: 477,
  monthlyPersistency: 0.92,
  totalIssuedPolicies: 12,
  totalActivePolicies: 11,
  bottleneck: "Increase presentations + improve closing"
};

const money = (v: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(v || 0);

const percent = (v: number) => `${((v || 0) * 100).toFixed(1)}%`;
const number = (v: number) => new Intl.NumberFormat("en-US").format(v || 0);

function Card({
  label,
  value,
  color = "neutral"
}: {
  label: string;
  value: string;
  color?: "neutral" | "cyan" | "green" | "red";
}) {
  const styles = {
    neutral: "border-gray-300 text-gray-900",
    cyan: "border-cyan-400 text-cyan-500",
    green: "border-green-500 text-green-600",
    red: "border-red-500 text-red-600"
  };

  return (
    <div className={`rounded-xl border-t-4 bg-white p-4 shadow-sm ${styles[color]}`}>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-gray-500">{label}</div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-3xl font-bold">Peace of Mind Command Center</h1>
          <p className="text-gray-500">Track production. Control income. Execute daily.</p>
          <div className="mt-2 inline-block bg-cyan-100 px-4 py-1 rounded-full">
            {data.monthDisplay}
          </div>
        </div>

        {/* KPI */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card label="Dials Needed Today" value={number(data.dailyDialTarget)} color="cyan" />
          <Card label="Real Income Pace" value={money(data.projectedActualAdvance)} color="green" />
          <Card label="Pipeline Pace" value={money(data.projectedAdvance)} color="cyan" />
          <Card label="Goal Progress" value={percent(data.issuedGoalProgress)} color="cyan" />
        </div>

        {/* REVENUE */}
        <div>
          <h2 className="text-xl font-bold mb-2">Revenue</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Card label="Actual Commission" value={money(data.totalActualAdvance)} color="green" />
            <Card label="Net Commission" value={money(data.netActualAdvance)} color="green" />
            <Card label="Actual Premium" value={money(data.totalActualPremium)} color="green" />
            <Card label="Submitted Premium" value={money(data.totalSubmittedPremium)} color="cyan" />
            <Card label="Projected Premium" value={money(data.projectedSubmittedPremium)} color="cyan" />
            <Card label="Expected Commission" value={money(data.totalExpectedAdvance)} color="cyan" />
          </div>
        </div>

        {/* ACTIVITY */}
        <div>
          <h2 className="text-xl font-bold mb-2">Activity</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card label="Dials" value={number(data.totalDials)} />
            <Card label="Contacts" value={number(data.totalContacts)} />
            <Card label="Presentations" value={number(data.totalPresentations)} />
            <Card label="Sales" value={number(data.totalSales)} />
          </div>
        </div>

        {/* PERFORMANCE */}
        <div>
          <h2 className="text-xl font-bold mb-2">Performance</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <Card label="Dial → Contact" value={percent(data.dialContactRate)} />
            <Card label="Contact → Pres" value={percent(data.contactPresentationRate)} />
            <Card label="Pres → Sale" value={percent(data.presentationSaleRate)} />
            <Card label="$/Dial" value={money(data.earningsPerDial)} />
            <Card label="Avg/Sale" value={money(data.avgAdvancePerSale)} />
          </div>
        </div>

        {/* RISK */}
        <div>
          <h2 className="text-xl font-bold mb-2">Chargebacks</h2>
          <div className="grid grid-cols-3 gap-4">
            <Card label="Policies" value={number(data.totalChargebackPolicies)} color="red" />
            <Card label="Amount" value={money(data.totalChargebackAmount)} color="red" />
            <Card label="Rate" value={percent(data.monthlyChargebackRate)} color="red" />
          </div>
        </div>

        {/* FOCUS */}
        <div className="bg-cyan-100 p-6 rounded-xl text-center">
          <p className="text-sm text-gray-600">Today’s Focus</p>
          <p className="text-xl font-bold">{data.bottleneck}</p>
        </div>

      </div>
    </div>
  );
}
