import React from "react";
import {
  Zap,
  ShieldCheck,
  LayoutDashboard,
  Smartphone,
  Layers,
  Clock,
  Gauge,
  CheckCircle,
} from "lucide-react";

const Feature = () => {
  const featuresData = [
    {
      icon: <Zap className="text-green-400 size-7" />,
      title: "Fast onboarding",
      description:
        "Get users signed up and logged in within seconds using optimized flows.",
    },
    {
      icon: <ShieldCheck className="text-green-400 size-7" />,
      title: "Secure authentication",
      description:
        "Industry-standard authentication with encrypted credentials.",
      highlight: true,
    },
    {
      icon: <LayoutDashboard className="text-green-400 size-7" />,
      title: "Modern UI",
      description:
        "Clean, minimal interface that feels fast and intuitive.",
    },
    {
      icon: <Smartphone className="text-green-400 size-7" />,
      title: "Responsive design",
      description:
        "Looks great on mobile, tablet, and desktop devices.",
    },
    {
      icon: <Layers className="text-green-400 size-7" />,
      title: "Scalable architecture",
      description:
        "Built to support growth as your user base expands.",
    },
    {
      icon: <Clock className="text-green-400 size-7" />,
      title: "Session management",
      description:
        "Persistent login with secure token-based sessions.",
    },
    {
      icon: <Gauge className="text-green-400 size-7" />,
      title: "Performance focused",
      description:
        "Optimized rendering for fast load times and smooth UX.",
    },
    {
      icon: <CheckCircle className="text-green-400 size-7" />,
      title: "Production ready",
      description:
        "Designed with real-world applications in mind.",
    },
  ];

  return (
    <section className="w-full bg-black py-20">
      {/* Header */}
      <div className="text-center px-6">
        <p className="font-medium text-green-400 px-8 py-1.5 rounded-full bg-green-950 border border-green-800 w-max mx-auto">
          Features
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold mt-4 text-white">
          Built for modern authentication
        </h2>
        <p className="mt-3 text-slate-400 max-w-xl mx-auto">
          Everything you need to build secure, scalable login and signup
          experiences.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 px-6 max-w-7xl mx-auto">
        {featuresData.map((feature, index) => (
          <div
            key={index}
            className={`hover:-translate-y-1 transition duration-300 ${
              feature.highlight
                ? "p-px rounded-2xl bg-linear-to-br from-green-600 to-green-900"
                : ""
            }`}
          >
            <div className="p-6 rounded-xl border border-white/10 bg-[#00A63E]/5 backdrop-blur-sm h-full">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-base font-medium text-white">
                {feature.title}
              </h3>
              <p className="text-slate-400 mt-2 text-sm">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Feature;
