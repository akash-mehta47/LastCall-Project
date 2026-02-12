import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  TrendingUp,
  Package,
  Settings,
  LogOut,
  DollarSign,
  Scale,
  Zap,
  AlertCircle,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Card from "../components/Card";
import Button from "../components/Button";
import ThemeToggle from "../components/ThemeToggle";
import {
  mockDashboardMetrics,
  mockClearanceListings,
  mockAnalyticsData,
} from "../utils/mockData";

// Logo import
import logo from "../assets/logo.png";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="lg:pl-64">
        <Header setSidebarOpen={setSidebarOpen} />

        <main className="p-4 md:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Track your clearance performance and food waste reduction
            </p>
          </div>

          <MetricsGrid />
          <div className="grid lg:grid-cols-3 gap-6 mt-6">
            <div className="lg:col-span-2">
              <AnalyticsCharts />
              <ClearanceListingsTable />
            </div>
            <div>
              <SurplusPredictionPanel />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function Sidebar({ sidebarOpen, setSidebarOpen }: any) {
  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: Package, label: "Inventory", active: false },
    { icon: TrendingUp, label: "Analytics", active: false },
    { icon: Settings, label: "Settings", active: false },
  ];

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transform transition-transform duration-200 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Updated Branding Section with Logo */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src={logo} alt="LastCall" className="h-8 w-auto" />
            <h2 className="text-xl font-bold text-gradient">LastCall</h2>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                item.active
                  ? "bg-primary-50 dark:bg-primary-950 text-primary-600 dark:text-primary-400"
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
              }`}
            >
              <item.icon size={20} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-800">
          <div className="mb-3 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <p className="text-sm font-medium">The Green Bowl</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Restaurant Account
            </p>
          </div>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-colors">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}

function Header({ setSidebarOpen }: any) {
  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-30">
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
        >
          <Menu size={24} />
        </button>

        <div className="flex-1 max-w-xl mx-auto lg:mx-0 lg:ml-8">
          <input
            type="text"
            placeholder="Search dashboard..."
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all outline-none"
          />
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
              GB
            </div>
            <ChevronDown size={16} />
          </div>
        </div>
      </div>
    </header>
  );
}

function MetricsGrid() {
  const metrics = [
    {
      icon: DollarSign,
      label: "Revenue from Clearance",
      value: `$${mockDashboardMetrics.revenueFromClearance.toLocaleString()}`,
      change: "+12.5%",
      positive: true,
      color: "text-green-600",
      bg: "bg-green-100 dark:bg-green-950",
    },
    {
      icon: Scale,
      label: "Food Saved",
      value: `${mockDashboardMetrics.foodSavedKg} kg`,
      change: "+18.2%",
      positive: true,
      color: "text-blue-600",
      bg: "bg-blue-100 dark:bg-blue-950",
    },
    {
      icon: Zap,
      label: "Active Deals",
      value: mockDashboardMetrics.activeDeals.toString(),
      change: "Live now",
      positive: true,
      color: "text-yellow-600",
      bg: "bg-yellow-100 dark:bg-yellow-950",
    },
    {
      icon: TrendingUp,
      label: "Waste Reduction",
      value: `${mockDashboardMetrics.wasteReduction}%`,
      change: "+8.3%",
      positive: true,
      color: "text-primary-600",
      bg: "bg-primary-100 dark:bg-primary-950",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <Card className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg ${metric.bg}`}>
                <metric.icon size={24} className={metric.color} />
              </div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
              {metric.label}
            </p>
            <p className="text-3xl font-bold mb-2">{metric.value}</p>
            <p
              className={`text-sm ${
                metric.positive ? "text-green-600" : "text-red-600"
              }`}
            >
              {metric.change} from last week
            </p>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

function SurplusPredictionPanel() {
  const [autoDiscountEnabled, setAutoDiscountEnabled] = useState(true);

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle size={20} className="text-primary-600" />
          <h3 className="text-lg font-bold">AI Surplus Prediction</h3>
        </div>

        <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-900 rounded-lg p-4 mb-4">
          <p className="text-sm font-medium text-amber-900 dark:text-amber-100 mb-2">
            High Surplus Alert
          </p>
          <p className="text-sm text-amber-800 dark:text-amber-200">
            You may waste <span className="font-bold">12 plates</span> between{" "}
            <span className="font-bold">9:00 PM – 10:00 PM</span>
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <span className="text-sm font-medium">Truffle Carbonara</span>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              4 plates
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <span className="text-sm font-medium">Caesar Salad</span>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              5 plates
            </span>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <span className="text-sm font-medium">Margherita Pizza</span>
            <span className="text-sm text-gray-600 dark:text-gray-400">
              3 plates
            </span>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-800">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="font-medium">Auto-Discount</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">
                Automatically create listings
              </p>
            </div>
            <button
              onClick={() => setAutoDiscountEnabled(!autoDiscountEnabled)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                autoDiscountEnabled
                  ? "bg-primary-600"
                  : "bg-gray-300 dark:bg-gray-700"
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  autoDiscountEnabled ? "translate-x-6" : "translate-x-0.5"
                }`}
              />
            </button>
          </div>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            When enabled, surplus items will be automatically listed with smart
            discounts 2 hours before closing.
          </p>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
        <div className="space-y-2">
          <Button variant="outline" className="w-full justify-start">
            Create Manual Listing
          </Button>
          <Button variant="outline" className="w-full justify-start">
            View All Orders
          </Button>
          <Button variant="outline" className="w-full justify-start">
            Generate Report
          </Button>
        </div>
      </Card>
    </div>
  );
}

function AnalyticsCharts() {
  return (
    <div className="space-y-6 mb-6">
      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4">Weekly Revenue</h3>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={mockAnalyticsData}>
            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-gray-200 dark:stroke-gray-800"
            />
            <XAxis dataKey="date" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#22c55e"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <Card className="p-6">
        <h3 className="text-lg font-bold mb-4">
          Food Saved (kg) vs Deals Completed
        </h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={mockAnalyticsData}>
            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-gray-200 dark:stroke-gray-800"
            />
            <XAxis dataKey="date" className="text-xs" />
            <YAxis className="text-xs" />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="foodSaved" fill="#3b82f6" />
            <Bar dataKey="deals" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

function ClearanceListingsTable() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-300";
      case "sold":
        return "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300";
      case "expired":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card className="overflow-hidden">
      <div className="p-6 border-b border-gray-200 dark:border-gray-800">
        <h3 className="text-lg font-bold">Clearance Listings</h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Dish Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Quantity
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Discount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
            {mockClearanceListings.map((listing) => (
              <tr
                key={listing.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-800/50"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium">{listing.dishName}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {listing.quantity}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-primary-600">
                    {listing.discount}% off
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                      listing.status
                    )}`}
                  >
                    {listing.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
