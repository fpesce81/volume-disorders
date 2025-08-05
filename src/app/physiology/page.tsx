"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Info,
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function PhysiologyPage() {
  const [activeSection, setActiveSection] = useState<string | null>(
    "compartments"
  );
  const [showAnswer, setShowAnswer] = useState(false);

  const toggleSection = (section: string) => {
    setActiveSection(activeSection === section ? null : section);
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
              <h1 className="text-2xl font-bold text-gray-900">Physiology</h1>
              <p className="text-sm text-gray-600">
                Body Fluid Compartments & Capillary Function
              </p>
            </div>
            <div className="w-24"></div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Introduction
          </h2>
          <div className="prose max-w-none text-gray-700 leading-relaxed">
            <p className="mb-4">
              Approximately 60% of body weight is fluid, commonly referred to as
              total body water, which is primarily composed of water containing
              sodium, potassium, and chloride. The remaining 40% is solid
              tissue, primarily bone.
            </p>
            <p className="mb-4">
              Two-thirds of our total body water is located in the intracellular
              space and one-third in the extracellular space. The extracellular
              space is further divided into the interstitial space, containing
              three-fourths of the extracellular volume, and plasma or
              intravascular space, containing the remaining one-fourth of
              extracellular volume.
            </p>
          </div>
        </div>

        {/* Body Fluid Compartments */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <button
            onClick={() => toggleSection("compartments")}
            className="w-full flex justify-between items-center text-left"
          >
            <h2 className="text-2xl font-bold text-gray-900">
              Body Fluid Compartments
            </h2>
            {activeSection === "compartments" ? (
              <ChevronUp className="w-6 h-6 text-gray-500" />
            ) : (
              <ChevronDown className="w-6 h-6 text-gray-500" />
            )}
          </button>

          {activeSection === "compartments" && (
            <div className="mt-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">
                    Total Body Water (60%)
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                      <span className="text-blue-800">
                        Intracellular (40% of body weight)
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                      <span className="text-green-800">
                        Extracellular (20% of body weight)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-green-900 mb-4">
                    Extracellular Space (20%)
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                      <span className="text-purple-800">
                        Interstitial (15% of body weight)
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                      <span className="text-red-800">
                        Plasma (5% of body weight)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-3">
                  Key Points:
                </h4>
                <ul className="space-y-2 text-gray-700">
                  <li>
                    • Intracellular compartment has high K+ (140 mEq/L) and low
                    Na+ (10 mEq/L)
                  </li>
                  <li>
                    • Extracellular compartment has low K+ (4 mEq/L) and high
                    Na+ (140 mEq/L)
                  </li>
                  <li>• This difference is maintained by Na+/K+ ATPase pump</li>
                  <li>
                    • Cell membranes are permeable to water but require
                    transporters for ions
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Capillary Function */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <button
            onClick={() => toggleSection("capillary")}
            className="w-full flex justify-between items-center text-left"
          >
            <h2 className="text-2xl font-bold text-gray-900">
              Capillary Function & Starling Forces
            </h2>
            {activeSection === "capillary" ? (
              <ChevronUp className="w-6 h-6 text-gray-500" />
            ) : (
              <ChevronDown className="w-6 h-6 text-gray-500" />
            )}
          </button>

          {activeSection === "capillary" && (
            <div className="mt-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Traditional Starling Model
                  </h3>
                  <div className="space-y-3 text-gray-700">
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                      <span>
                        High hydrostatic pressure favors fluid movement
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full mt-2"></div>
                      <span>High oncotic pressure opposes fluid movement</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-purple-500 rounded-full mt-2"></div>
                      <span>
                        Two-way street: fluid filtered at arteriolar end,
                        absorbed at venular end
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Revised Understanding
                  </h3>
                  <div className="space-y-3 text-gray-700">
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                      <span>
                        No pressure gradient drives fluid back to intravascular
                        space
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-orange-500 rounded-full mt-2"></div>
                      <span>Empirically a one-way street</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full mt-2"></div>
                      <span>
                        Interstitial fluid removed by lymphatic drainage
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Glycocalyx */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <button
            onClick={() => toggleSection("glycocalyx")}
            className="w-full flex justify-between items-center text-left"
          >
            <h2 className="text-2xl font-bold text-gray-900">
              Endothelial Glycocalyx
            </h2>
            {activeSection === "glycocalyx" ? (
              <ChevronUp className="w-6 h-6 text-gray-500" />
            ) : (
              <ChevronDown className="w-6 h-6 text-gray-500" />
            )}
          </button>

          {activeSection === "glycocalyx" && (
            <div className="mt-6 space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-blue-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-blue-900 mb-4">
                    Structure
                  </h3>
                  <div className="space-y-3 text-blue-800">
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                      <span>
                        Layer of proteoglycans and glycosaminoglycan side chains
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                      <span>Sialoproteins bound to luminal portion</span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-blue-500 rounded-full mt-2"></div>
                      <span>
                        Albumin, thrombomodulin, and cell adhesion molecules
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-red-50 rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-red-900 mb-4">
                    Pathologic States
                  </h3>
                  <div className="space-y-3 text-red-800">
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                      <span>
                        Glycocalyx breaks down in inflammation, ischemia, sepsis
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                      <span>
                        Increased protein filtration into interstitium
                      </span>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-3 h-3 bg-red-500 rounded-full mt-2"></div>
                      <span>
                        Transcapillary albumin escape: 20% vs 5% normal
                      </span>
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

          <div className="bg-blue-50 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              Question: What percentage of body weight is total body water?
            </h3>

            <div className="space-y-3">
              <button className="w-full text-left p-3 rounded-lg border border-gray-300 hover:bg-blue-100 transition-colors">
                A) 40%
              </button>
              <button className="w-full text-left p-3 rounded-lg border border-gray-300 hover:bg-blue-100 transition-colors">
                B) 50%
              </button>
              <button className="w-full text-left p-3 rounded-lg border border-gray-300 hover:bg-blue-100 transition-colors">
                C) 60%
              </button>
              <button className="w-full text-left p-3 rounded-lg border border-gray-300 hover:bg-blue-100 transition-colors">
                D) 70%
              </button>
            </div>

            <button
              onClick={() => setShowAnswer(!showAnswer)}
              className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
            >
              {showAnswer ? "Hide Answer" : "Show Answer"}
            </button>

            {showAnswer && (
              <div className="mt-4 p-4 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2 text-green-800">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-semibold">Correct Answer: C) 60%</span>
                </div>
                <p className="mt-2 text-green-700">
                  Approximately 60% of body weight is fluid, commonly referred
                  to as total body water.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/cases"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Continue to Clinical Cases
          </Link>
        </div>
      </main>
    </div>
  );
}
