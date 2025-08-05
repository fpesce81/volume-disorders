"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calculator, Info, CheckCircle } from "lucide-react";

interface CalculatorResult {
  value: number;
  unit: string;
  interpretation: string;
  recommendations: string[];
}

export default function CalculatorsPage() {
  const [activeCalculator, setActiveCalculator] = useState<string | null>(null);
  const [formData, setFormData] = useState<{
    [key: string]: Record<string, unknown>;
  }>({});
  const [results, setResults] = useState<{ [key: string]: CalculatorResult }>(
    {}
  );

  const updateFormData = (
    calculator: string,
    field: string,
    value: unknown
  ) => {
    setFormData((prev) => ({
      ...prev,
      [calculator]: {
        ...prev[calculator],
        [field]: value,
      },
    }));
  };

  const calculateFluidDeficit = () => {
    const data = formData.fluidDeficit || {};
    if (!data.weight || !data.currentNa) return;

    const weight = parseFloat(data.weight as string);
    const currentNa = parseFloat(data.currentNa as string);
    const targetNa = 140; // Normal sodium
    const totalBodyWater = weight * 0.6; // 60% of body weight
    const waterDeficit = totalBodyWater * ((currentNa - targetNa) / targetNa);

    const result: CalculatorResult = {
      value: Math.round(waterDeficit * 100) / 100,
      unit: "L",
      interpretation:
        waterDeficit > 0 ? "Water deficit present" : "No water deficit",
      recommendations: [
        "Correct slowly to avoid osmotic demyelination syndrome",
        "Target correction rate: 0.5 mEq/L/hour",
        "Monitor sodium levels closely",
        "Consider underlying cause of hypernatremia",
      ],
    };

    setResults((prev) => ({ ...prev, fluidDeficit: result }));
  };

  const calculateDiureticDose = () => {
    const data = formData.diureticDose || {};
    if (!data.homeDose || !data.urgency) return;

    const homeDose = parseFloat(data.homeDose as string);
    let multiplier = 1;

    switch (data.urgency) {
      case "acute":
        multiplier = 2.5;
        break;
      case "moderate":
        multiplier = 1.5;
        break;
      case "maintenance":
        multiplier = 1;
        break;
    }

    const result: CalculatorResult = {
      value: Math.round(homeDose * multiplier * 10) / 10,
      unit: "mg",
      interpretation: `Intravenous furosemide dose for ${data.urgency} decompensation`,
      recommendations: [
        "Administer IV bolus over 1-2 minutes",
        "Monitor urine output and electrolytes",
        "Consider continuous infusion for refractory cases",
        "Monitor for ototoxicity with high doses",
      ],
    };

    setResults((prev) => ({ ...prev, diureticDose: result }));
  };

  const calculateVolumeStatus = () => {
    const data = formData.volumeStatus || {};
    if (!data.weight || !data.height || !data.gender) return;

    const weight = parseFloat(data.weight as string);
    const height = parseFloat(data.height as string);
    const isMale = data.gender === "male";

    // Calculate ideal body weight

    // Calculate ideal body weight
    let idealWeight = 0;
    if (isMale) {
      idealWeight = 50 + 2.3 * ((height - 152.4) / 2.54);
    } else {
      idealWeight = 45.5 + 2.3 * ((height - 152.4) / 2.54);
    }

    const weightDifference = weight - idealWeight;
    const percentDifference = (weightDifference / idealWeight) * 100;

    let interpretation = "";
    let recommendations: string[] = [];

    if (percentDifference > 10) {
      interpretation = "Volume overload likely";
      recommendations = [
        "Consider diuretic therapy",
        "Monitor for signs of heart failure",
        "Assess for underlying cause",
        "Consider fluid restriction",
      ];
    } else if (percentDifference < -10) {
      interpretation = "Volume depletion possible";
      recommendations = [
        "Assess for dehydration",
        "Consider fluid resuscitation",
        "Monitor for orthostatic hypotension",
        "Evaluate for underlying cause",
      ];
    } else {
      interpretation = "Euvolemic";
      recommendations = [
        "Continue current management",
        "Monitor for changes in volume status",
        "Regular follow-up recommended",
      ];
    }

    const result: CalculatorResult = {
      value: Math.round(percentDifference * 10) / 10,
      unit: "%",
      interpretation,
      recommendations,
    };

    setResults((prev) => ({ ...prev, volumeStatus: result }));
  };

  const calculators = [
    {
      id: "fluidDeficit",
      title: "Fluid Deficit Calculator",
      description: "Calculate water deficit in hypernatremia",
      fields: [
        {
          name: "weight",
          label: "Weight (kg)",
          type: "number",
          required: true,
        },
        {
          name: "currentNa",
          label: "Current Sodium (mEq/L)",
          type: "number",
          required: true,
        },
      ],
      calculate: calculateFluidDeficit,
    },
    {
      id: "diureticDose",
      title: "Diuretic Dosing Calculator",
      description:
        "Calculate IV furosemide dose based on home dose and urgency",
      fields: [
        {
          name: "homeDose",
          label: "Home Furosemide Dose (mg)",
          type: "number",
          required: true,
        },
        {
          name: "urgency",
          label: "Clinical Urgency",
          type: "select",
          options: [
            { value: "acute", label: "Acute Decompensation" },
            { value: "moderate", label: "Moderate Symptoms" },
            { value: "maintenance", label: "Maintenance" },
          ],
          required: true,
        },
      ],
      calculate: calculateDiureticDose,
    },
    {
      id: "volumeStatus",
      title: "Volume Status Assessment",
      description: "Assess volume status based on weight vs ideal body weight",
      fields: [
        {
          name: "weight",
          label: "Current Weight (kg)",
          type: "number",
          required: true,
        },
        {
          name: "height",
          label: "Height (cm)",
          type: "number",
          required: true,
        },
        { name: "age", label: "Age (years)", type: "number", required: true },
        {
          name: "gender",
          label: "Gender",
          type: "select",
          options: [
            { value: "male", label: "Male" },
            { value: "female", label: "Female" },
          ],
          required: true,
        },
      ],
      calculate: calculateVolumeStatus,
    },
  ];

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
                Clinical Calculators
              </h1>
              <p className="text-sm text-gray-600">
                Tools for Volume Management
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
            Clinical Calculators
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            These calculators provide clinical tools for volume management,
            diuretic dosing, and fluid status assessment. Use them to guide
            clinical decision-making in patients with volume disorders.
          </p>
          <div className="flex items-center space-x-2 text-blue-600">
            <Info className="w-5 h-5" />
            <span className="text-sm">
              Enter patient data and click calculate to get results
            </span>
          </div>
        </div>

        {/* Calculator List */}
        <div className="space-y-8 mb-8">
          {calculators.map((calculator) => (
            <div
              key={calculator.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <button
                onClick={() =>
                  setActiveCalculator(
                    activeCalculator === calculator.id ? null : calculator.id
                  )
                }
                className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Calculator className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {calculator.title}
                      </h3>
                      <p className="text-gray-600">{calculator.description}</p>
                    </div>
                  </div>
                  <div className="text-gray-500">
                    {activeCalculator === calculator.id ? "−" : "+"}
                  </div>
                </div>
              </button>

              {activeCalculator === calculator.id && (
                <div className="px-6 pb-6 space-y-6">
                  {/* Calculator Form */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">
                      Patient Data
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {calculator.fields.map((field) => (
                        <div key={field.name}>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {field.label}
                          </label>
                          {field.type === "select" ? (
                            <select
                              value={
                                (formData[calculator.id]?.[
                                  field.name
                                ] as string) || ""
                              }
                              onChange={(e) =>
                                updateFormData(
                                  calculator.id,
                                  field.name,
                                  e.target.value
                                )
                              }
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              required={field.required}
                              aria-label={field.label}
                            >
                              <option value="">Select...</option>
                              {field.options?.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type={field.type}
                              value={
                                (formData[calculator.id]?.[
                                  field.name
                                ] as string) || ""
                              }
                              onChange={(e) =>
                                updateFormData(
                                  calculator.id,
                                  field.name,
                                  e.target.value
                                )
                              }
                              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                              required={field.required}
                              aria-label={field.label}
                              placeholder={field.label}
                            />
                          )}
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={calculator.calculate}
                      className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Calculate
                    </button>
                  </div>

                  {/* Results */}
                  {results[calculator.id] && (
                    <div className="bg-green-50 rounded-xl p-6">
                      <h4 className="text-lg font-semibold text-green-900 mb-4">
                        Results
                      </h4>
                      <div className="space-y-4">
                        <div className="flex items-center space-x-3">
                          <CheckCircle className="w-6 h-6 text-green-600" />
                          <div>
                            <span className="text-2xl font-bold text-green-900">
                              {results[calculator.id].value}{" "}
                              {results[calculator.id].unit}
                            </span>
                            <p className="text-green-800 font-medium">
                              {results[calculator.id].interpretation}
                            </p>
                          </div>
                        </div>

                        <div className="bg-white rounded-lg p-4">
                          <h5 className="font-semibold text-gray-900 mb-2">
                            Recommendations:
                          </h5>
                          <ul className="space-y-2">
                            {results[calculator.id].recommendations.map(
                              (rec, index) => (
                                <li
                                  key={index}
                                  className="flex items-start space-x-2 text-gray-700"
                                >
                                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                                  <span>{rec}</span>
                                </li>
                              )
                            )}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Clinical Pearls */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Clinical Pearls
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3">
                Fluid Management
              </h3>
              <ul className="space-y-2 text-blue-800">
                <li>
                  • Correct hypernatremia slowly to avoid osmotic demyelination
                </li>
                <li>
                  • Monitor for signs of volume overload during resuscitation
                </li>
                <li>
                  • Consider underlying cause when calculating fluid needs
                </li>
                <li>• Use clinical assessment alongside calculations</li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-green-900 mb-3">
                Diuretic Therapy
              </h3>
              <ul className="space-y-2 text-green-800">
                <li>• Start with 2.5x home dose for acute decompensation</li>
                <li>• Monitor electrolytes, especially potassium</li>
                <li>• Consider continuous infusion for refractory cases</li>
                <li>• Watch for ototoxicity with high doses</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Link
            href="/cases"
            className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Clinical Cases</span>
          </Link>

          <Link
            href="/venous-congestion"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Continue to Venous Congestion
          </Link>
        </div>
      </main>
    </div>
  );
}
