"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Heart,
  AlertTriangle,
  Info,
  CheckCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function VenousCongestionPage() {
  const [activeSection, setActiveSection] = useState<string | null>("overview");
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [showQuizAnswer, setShowQuizAnswer] = useState(false);

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
  };

  const handleQuizAnswer = (answer: number) => {
    setQuizAnswer(answer);
    setShowQuizAnswer(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <Link
              href="/"
              className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Venous Congestion
              </h1>
              <p className="text-sm text-gray-600">Impact on Kidney Function</p>
            </div>
            <div className="w-24"></div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Venous Congestion & Kidney Function
          </h2>
          <div className="prose max-w-none text-gray-700 leading-relaxed">
            <p className="mb-4">
              Historically, acute kidney injury (AKI) in patients with heart
              failure has been simplified to a model of reduced cardiac output
              from a failing left ventricle resulting in decreased renal blood
              flow. However, recent research has highlighted the critical role
              of venous congestion in kidney dysfunction.
            </p>
            <p className="mb-4">
              Venous congestion has garnered increased attention due to its
              consistent association with worsening kidney function, leading to
              efforts at decongestion emerging as a central tenet in the
              management of hospitalized patients with acute decompensated heart
              failure.
            </p>
          </div>
        </div>

        {/* Overview */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <button
            onClick={() => toggleSection("overview")}
            className="w-full flex justify-between items-center text-left"
          >
            <h2 className="text-2xl font-bold text-gray-900">
              Pathophysiology Overview
            </h2>
            {activeSection === "overview" ? (
              <ChevronUp className="w-6 h-6 text-gray-500" />
            ) : (
              <ChevronDown className="w-6 h-6 text-gray-500" />
            )}
          </button>

          {activeSection === "overview" && (
            <div className="mt-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-red-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-red-900 mb-4">
                    Traditional Model
                  </h3>
                  <div className="space-y-3 text-red-800">
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                      <span>
                        Reduced cardiac output → decreased renal blood flow
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                      <span>Requires severely depressed cardiac output</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                      <span>
                        GFR maintained until autoregulatory threshold exceeded
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">
                    Venous Congestion Model
                  </h3>
                  <div className="space-y-3 text-blue-800">
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                      <span>
                        Elevated central venous pressure → renal venous pressure
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                      <span>Decreased arteriovenous gradient</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                      <span>Complex interplay of factors</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mechanisms */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <button
            onClick={() => toggleSection("mechanisms")}
            className="w-full flex justify-between items-center text-left"
          >
            <h2 className="text-2xl font-bold text-gray-900">
              Mechanisms of Kidney Injury
            </h2>
            {activeSection === "mechanisms" ? (
              <ChevronUp className="w-6 h-6 text-gray-500" />
            ) : (
              <ChevronDown className="w-6 h-6 text-gray-500" />
            )}
          </button>

          {activeSection === "mechanisms" && (
            <div className="mt-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Hemodynamic Effects
                  </h3>
                  <div className="space-y-3 text-gray-700">
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                      <span>
                        Rise in renal venous pressure decreases arteriovenous
                        gradient
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
                      <span>
                        Impaired renal blood flow and perfusion pressure
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-purple-500 rounded-full mt-2"></div>
                      <span>
                        Juxtaglomerular apparatus stimulation → renin release
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Inflammatory Cascade
                  </h3>
                  <div className="space-y-3 text-gray-700">
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                      <span>Nuclear factor κB activation</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mt-2"></div>
                      <span>Proinflammatory gene expression</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full mt-2"></div>
                      <span>Endothelial dysfunction and vasoconstriction</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  Key Experimental Findings
                </h4>
                <ul className="space-y-2 text-gray-700">
                  <li>
                    • Animal models show significant reductions in renal blood
                    flow with elevated RVP
                  </li>
                  <li>
                    • Renal interstitial pressure rises proportionally with
                    renal venous pressure
                  </li>
                  <li>
                    • Splanchnic congestion increases intra-abdominal pressure
                    (&gt;8 mm Hg)
                  </li>
                  <li>• Denervated kidneys don't show hemodynamic changes</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Clinical Implications */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <button
            onClick={() => toggleSection("clinical")}
            className="w-full flex justify-between items-center text-left"
          >
            <h2 className="text-2xl font-bold text-gray-900">
              Clinical Implications
            </h2>
            {activeSection === "clinical" ? (
              <ChevronUp className="w-6 h-6 text-gray-500" />
            ) : (
              <ChevronDown className="w-6 h-6 text-gray-500" />
            )}
          </button>

          {activeSection === "clinical" && (
            <div className="mt-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">
                    Assessment
                  </h3>
                  <div className="space-y-3 text-blue-800">
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                      <span>Jugular venous pressure assessment</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                      <span>Hepatomegaly and ascites evaluation</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                      <span>Central venous pressure monitoring</span>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-green-900 mb-4">
                    Management
                  </h3>
                  <div className="space-y-3 text-green-800">
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
                      <span>Aggressive decongestion strategies</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
                      <span>Intravenous loop diuretics</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
                      <span>Consider ultrafiltration in refractory cases</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Interactive Quiz */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Knowledge Check
          </h2>

          <div className="bg-blue-50 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              Question: What is the primary mechanism by which venous congestion
              affects kidney function?
            </h3>

            <div className="space-y-3">
              <button
                onClick={() => handleQuizAnswer(0)}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  quizAnswer === 0
                    ? "border-blue-500 bg-blue-100"
                    : "border-gray-300 hover:bg-blue-100"
                }`}
              >
                A) Direct compression of renal arteries
              </button>
              <button
                onClick={() => handleQuizAnswer(1)}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  quizAnswer === 1
                    ? "border-blue-500 bg-blue-100"
                    : "border-gray-300 hover:bg-blue-100"
                }`}
              >
                B) Decreased arteriovenous gradient across renal bed
              </button>
              <button
                onClick={() => handleQuizAnswer(2)}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  quizAnswer === 2
                    ? "border-blue-500 bg-blue-100"
                    : "border-gray-300 hover:bg-blue-100"
                }`}
              >
                C) Increased sympathetic nervous system activity
              </button>
              <button
                onClick={() => handleQuizAnswer(3)}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  quizAnswer === 3
                    ? "border-blue-500 bg-blue-100"
                    : "border-gray-300 hover:bg-blue-100"
                }`}
              >
                D) Direct tubular toxicity
              </button>
            </div>

            {showQuizAnswer && (
              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2 text-green-800 mb-2">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">
                    Correct Answer: B) Decreased arteriovenous gradient across
                    renal bed
                  </span>
                </div>
                <p className="text-green-700">
                  Elevated renal venous pressure decreases the arteriovenous
                  gradient across the renal bed, reducing renal perfusion
                  pressure and impairing renal blood flow. This is the primary
                  hemodynamic mechanism by which venous congestion affects
                  kidney function.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Key References */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Key References
          </h2>
          <div className="space-y-4 text-gray-700">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-medium">
                Damman K, et al. Increased central venous pressure is associated
                with impaired renal function and mortality in a broad spectrum
                of patients with cardiovascular disease. J Am Coll Cardiol.
                2009;53(7):582-588.
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-medium">
                Mullens W, et al. Elevated intra-abdominal pressure in acute
                decompensated heart failure: a potential contributor to
                worsening renal function? J Am Coll Cardiol. 2008;51(3):300-306.
              </p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-medium">
                Hanberg JS, et al. Reduced cardiac index is not the dominant
                driver of renal dysfunction in heart failure. J Am Coll Cardiol.
                2016;67(19):2199-2208.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Link
            href="/calculators"
            className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Calculators</span>
          </Link>

          <Link
            href="/"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Return to Home
          </Link>
        </div>
      </main>
    </div>
  );
}
