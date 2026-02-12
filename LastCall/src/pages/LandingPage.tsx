import { motion } from "framer-motion";
import {
  ArrowRight,
  TrendingUp,
  Clock,
  Shield,
  Target,
  BarChart3,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import Card from "../components/Card";
import { mockDeals } from "../utils/mockData";
import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <HowItWorksSection />
      <BenefitsSection />
      <LiveClearanceFeed />
      <TrustAndSafety />
      <Footer />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-emerald-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 py-20 md:py-32">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="inline-block mb-6 px-4 py-2 bg-primary-100 dark:bg-primary-950 rounded-full text-primary-700 dark:text-primary-300 text-sm font-medium"
          >
            AI-Powered Food Waste Reduction
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Turn Food Waste Into <span className="text-gradient">Revenue</span>{" "}
            — Automatically
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-10 max-w-3xl mx-auto">
            LastCall helps restaurants predict surplus, auto-discount meals, and
            connect with nearby buyers in real time
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/dashboard">
              <Button size="lg" className="w-full sm:w-auto">
                Restaurant Dashboard Demo <ArrowRight size={20} />
              </Button>
            </Link>
            <Link to="/deals">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Find Nearby Deals
              </Button>
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-16"
          >
            <img
              src="https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Dashboard Preview"
              className="rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-800"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      icon: BarChart3,
      title: "AI Predicts Surplus",
      description:
        "Machine learning analyzes your sales patterns and predicts potential food waste 2 hours before closing",
    },
    {
      icon: TrendingUp,
      title: "Auto-Discount & List",
      description:
        "System automatically creates discounted listings and notifies nearby buyers through the app",
    },
    {
      icon: Users,
      title: "Buyers Reserve & Pick Up",
      description:
        "Customers reserve meals at discounted prices and pick them up before closing time",
    },
  ];

  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Three simple steps to reduce waste and increase revenue
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card hover className="p-8 text-center h-full">
                <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 dark:bg-primary-950 rounded-2xl flex items-center justify-center">
                  <step.icon
                    size={32}
                    className="text-primary-600 dark:text-primary-400"
                  />
                </div>
                <div className="text-sm font-bold text-primary-600 dark:text-primary-400 mb-2">
                  STEP {index + 1}
                </div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {step.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Increase Revenue by 18%",
      description:
        "Turn potential waste into profit with smart last-minute sales",
    },
    {
      icon: Target,
      title: "Reduce Waste by 65%",
      description:
        "AI predictions help you make better decisions before food expires",
    },
    {
      icon: Clock,
      title: "Save 2 Hours Daily",
      description:
        "Automated listings and buyer matching eliminate manual work",
    },
    {
      icon: Shield,
      title: "Zero Risk",
      description: "You set minimum prices. We handle the rest automatically",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Restaurants Love SurplusIQ
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Join over 2,000 restaurants already reducing waste and boosting
            profits
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover className="p-6 h-full">
                <benefit.icon
                  size={40}
                  className="text-primary-600 dark:text-primary-400 mb-4"
                />
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {benefit.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LiveClearanceFeed() {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Live Clearance Feed
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            See what's available right now near you
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockDeals.slice(0, 4).map((deal, index) => (
            <DealCard key={deal.id} deal={deal} index={index} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/deals">
            <Button size="lg">
              View All Deals <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function DealCard({ deal, index }: { deal: any; index: number }) {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const expiry = new Date(deal.expiresAt).getTime();
      const diff = expiry - now;

      if (diff <= 0) {
        setTimeLeft("Expired");
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setTimeLeft(`${hours}h ${minutes}m`);
    };

    updateTimer();
    const interval = setInterval(updateTimer, 60000);
    return () => clearInterval(interval);
  }, [deal.expiresAt]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
    >
      <Card hover className="overflow-hidden">
        <div className="relative">
          <img
            src={deal.dishImage}
            alt={deal.dishName}
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            -{deal.discountPercentage}%
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg mb-1">{deal.dishName}</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
            {deal.restaurantName}
          </p>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl font-bold text-primary-600">
              ${deal.discountedPrice}
            </span>
            <span className="text-sm text-gray-500 line-through">
              ${deal.originalPrice}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">
              {deal.distance} km away
            </span>
            <span className="font-medium text-red-600">{timeLeft}</span>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

function TrustAndSafety() {
  return (
    <section className="py-20 md:py-32 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Trust & Safety First
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Every listing includes critical safety information
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <Card className="p-6 text-center">
            <Shield
              size={48}
              className="text-primary-600 dark:text-primary-400 mx-auto mb-4"
            />
            <h3 className="text-xl font-bold mb-2">Hygiene Scores</h3>
            <p className="text-gray-600 dark:text-gray-400">
              All restaurants display verified health inspection ratings
            </p>
          </Card>
          <Card className="p-6 text-center">
            <Clock
              size={48}
              className="text-primary-600 dark:text-primary-400 mx-auto mb-4"
            />
            <h3 className="text-xl font-bold mb-2">Prep Time</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Know exactly when your food was prepared
            </p>
          </Card>
          <Card className="p-6 text-center">
            <Target
              size={48}
              className="text-primary-600 dark:text-primary-400 mx-auto mb-4"
            />
            <h3 className="text-xl font-bold mb-2">Safe-to-Eat Timer</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Clear countdown shows safe consumption window
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            {/* Logo and Branding Integration */}
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="LastCall Logo" className="h-8 w-auto " />
              <h3 className="text-white font-bold text-lg">LastCall</h3>
            </div>
            <p className="text-sm">
              Turning food waste into revenue with AI-powered predictions and
              real-time marketplace.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">For Restaurants</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-primary-400 transition-colors"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-primary-400 transition-colors"
                >
                  Pricing
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-primary-400 transition-colors"
                >
                  Success Stories
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-primary-400 transition-colors"
                >
                  Get Started
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">For Buyers</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-primary-400 transition-colors"
                >
                  Download App
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-primary-400 transition-colors"
                >
                  How to Order
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-primary-400 transition-colors"
                >
                  Safety Guidelines
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-primary-400 transition-colors"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#"
                  className="hover:text-primary-400 transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-primary-400 transition-colors"
                >
                  Blog
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-primary-400 transition-colors"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-primary-400 transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; 2024 LastCall. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
