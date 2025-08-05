import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Calculator,
  Stethoscope,
  Users,
  ArrowRight,
  Heart,
  Brain,
  Activity,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Stethoscope className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  Volume Disorders
                </h1>
                <p className="text-sm text-gray-600">Core Curriculum 2025</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link
                href="/physiology"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Physiology
              </Link>
              <Link
                href="/cases"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Clinical Cases
              </Link>
              <Link
                href="/calculators"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Calculators
              </Link>
              <Link
                href="/venous-congestion"
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                Venous Congestion
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Disorders of Volume
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Core Curriculum 2025 for Nephrologists
          </p>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Understanding and managing volume disorders is essential for
            nephrologists. This comprehensive curriculum covers physiology,
            clinical cases, and management strategies through interactive
            learning modules.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Link href="/physiology" className="group">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Physiology
              </h3>
              <p className="text-gray-600 text-sm">
                Learn about body fluid compartments, capillary permeability, and
                the role of the glycocalyx.
              </p>
            </div>
          </Link>

          <Link href="/cases" className="group">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Clinical Cases
              </h3>
              <p className="text-gray-600 text-sm">
                Interactive case studies covering septic shock, heart failure,
                and volume management.
              </p>
            </div>
          </Link>

          <Link href="/calculators" className="group">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Calculator className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Calculators
              </h3>
              <p className="text-gray-600 text-sm">
                Clinical calculators for fluid management, diuretic dosing, and
                volume assessment.
              </p>
            </div>
          </Link>

          <Link href="/venous-congestion" className="group">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Venous Congestion
              </h3>
              <p className="text-gray-600 text-sm">
                Understanding the impact of venous congestion on kidney function
                and management.
              </p>
            </div>
          </Link>
        </div>

        {/* Key Concepts Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Key Concepts
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Body Fluid Compartments
              </h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span>60% of body weight is fluid (total body water)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>2/3 intracellular, 1/3 extracellular</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span>Extracellular: 3/4 interstitial, 1/4 plasma</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Volume Disorders
              </h3>
              <div className="space-y-3 text-gray-700">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>Hypovolemia: impaired tissue perfusion</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span>Hypervolemia: respiratory failure risk</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span>Venous congestion: kidney function impact</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <Link
            href="/physiology"
            className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors text-lg font-semibold"
          >
            <span>Start Learning</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-4">
              Volume Disorders Core Curriculum
            </h3>
            <p className="text-gray-400 mb-6">
              Comprehensive learning platform for nephrologists covering volume
              disorders, physiology, and clinical management strategies.
            </p>
            <div className="flex justify-center space-x-6 text-sm text-gray-400">
              <span>© 2025 Core Curriculum</span>
              <span>•</span>
              <span>Nayan Arora & Sarah F. Sanghavi</span>
              <span>•</span>
              <span>AJKD Core Curriculum</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
