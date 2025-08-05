"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Info,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface Case {
  id: string;
  title: string;
  description: string;
  patient: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  keyPoints: string[];
}

const cases: Case[] = [
  {
    id: "case1",
    title: "Case 1: Septic Shock with Volume Overload",
    description:
      "A 54-year-old woman with type 2 diabetes admitted for septic shock due to ascending cholangitis",
    patient:
      "54-year-old woman with type 2 diabetes was admitted to the medical intensive care unit for septic shock due to ascending cholangitis. She received 3 liters of intravenous fluids and was treated with piperacillin/tazobactam and norepinephrine. An endoscopic retrograde cholangiopancreatography was performed successfully with choledocholithiasis retrieval on hospital day 3. Her blood pressure improved to 98/55 by day 4, and norepinephrine was discontinued. On her current examination, she has pitting edema of her upper and lower extremities. She has no jugular venous distention, her lungs are clear, and she has 3-second capillary refill. Her urine output has been at least 0.5 mL/kg per hour.",
    question:
      "What is the mechanism of the most likely cause of extracellular volume excess in this patient?",
    options: [
      "Decreased cardiac inotropy",
      "Increased antidiuretic hormone secretion",
      "Increased capillary permeability",
      "Decreased oncotic pressure",
    ],
    correctAnswer: 2,
    explanation:
      "This patient has edema, which indicates extracellular volume excess and specifically expansion of the interstitial compartment. The correct answer is increased capillary permeability. In states of inflammation, ischemia, and sepsis, the glycocalyx breaks down, leading to increased filtration of proteins into the interstitium through endothelial clefts. The transcapillary rate of albumin escape may be as high as 20% in these conditions as opposed to 5% under physiologic conditions.",
    keyPoints: [
      "Edema indicates extracellular volume excess and expansion of the interstitial compartment",
      "Glycocalyx breakdown occurs in inflammation, ischemia, and sepsis",
      "Increased protein filtration into interstitium through endothelial clefts",
      "Transcapillary albumin escape: 20% in critical illness vs 5% normal",
    ],
  },
  {
    id: "case2",
    title: "Case 2: Heart Failure with Venous Congestion",
    description:
      "A 60-year-old woman with heart failure with reduced ejection fraction admitted for acute decompensation",
    patient:
      "60-year-old woman with heart failure with reduced ejection fraction is admitted to the hospital with shortness of breath with minimal exertion, orthopnea, increased lower extremity edema, and weight gain. She recently returned from a road trip where her diet consisted primarily of meals purchased at fast food restaurants. She denies any recent medication changes, fever, chills, or chest pain. Her home medications include furosemide, 40 mg daily; metoprolol succinate, 50 mg daily; valsartan, 160 mg daily; spironolactone, 25 mg daily; and aspirin, 81 mg daily. Her blood pressure is 150/78 mm Hg; pulse is 86 bpm; respiratory rate is 22 breaths/min; and she has an oxygen saturation of 97% with 2L of supplemental oxygen. On examination she is tachypneic with pulmonary rales. Jugular venous pressure is at the angle of her mandible, and she has 2+ pitting edema in her lower extremities. She is warm to the touch. Her laboratory results show: Na 135 mEq/L, K 4.9 mEq/L, Cl 105 mEq/L, CO2 23 mEq/L, BUN 63 mg/dL, Creatinine 2.2 mg/dL.",
    question: "What is the next best step in management?",
    options: [
      "Discontinue valsartan",
      "Initiate ultrafiltration",
      "Prescribe furosemide intravenously",
      "Initiate dobutamine",
    ],
    correctAnswer: 2,
    explanation:
      "The patient is admitted with acute decompensated heart failure and signs of volume overload despite outpatient diuretics. The next best step in therapy is to initiate intravenous loop diuretics at 2.5 times the patient's home dose. Venous congestion plays a vital role in a complex interplay of factors leading to AKI, including macro and microcirculatory dysfunction.",
    keyPoints: [
      "Venous congestion is consistently associated with worsening kidney function",
      "Elevated central venous pressure transmits to renal veins",
      "Rise in renal venous pressure decreases arteriovenous gradient",
      "Intravenous loop diuretics at 2.5x home dose is standard therapy",
    ],
  },
];

export default function CasesPage() {
  const [selectedCase, setSelectedCase] = useState<string | null>(null);
  const [selectedAnswers, setSelectedAnswers] = useState<{
    [key: string]: number;
  }>({});
  const [showAnswers, setShowAnswers] = useState<{ [key: string]: boolean }>(
    {}
  );

  const handleAnswerSelect = (caseId: string, answerIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [caseId]: answerIndex,
    }));
  };

  const toggleAnswer = (caseId: string) => {
    setShowAnswers((prev) => ({
      ...prev,
      [caseId]: !prev[caseId],
    }));
  };

  const getCaseById = (id: string) => cases.find((c) => c.id === id);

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
                Clinical Cases
              </h1>
              <p className="text-sm text-gray-600">
                Interactive Case Studies in Volume Disorders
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
            Clinical Cases
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            These interactive case studies cover key clinical scenarios in
            volume disorders. Each case includes a patient presentation,
            clinical question, and detailed explanation of the pathophysiology
            and management approach.
          </p>
          <div className="flex items-center space-x-2 text-blue-600">
            <Info className="w-5 h-5" />
            <span className="text-sm">
              Click on a case to begin the interactive learning experience
            </span>
          </div>
        </div>

        {/* Case List */}
        <div className="space-y-6 mb-8">
          {cases.map((caseItem) => (
            <div
              key={caseItem.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <button
                onClick={() =>
                  setSelectedCase(
                    selectedCase === caseItem.id ? null : caseItem.id
                  )
                }
                className="w-full p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {caseItem.title}
                    </h3>
                    <p className="text-gray-600">{caseItem.description}</p>
                  </div>
                  {selectedCase === caseItem.id ? (
                    <ChevronUp className="w-6 h-6 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-gray-500" />
                  )}
                </div>
              </button>

              {selectedCase === caseItem.id && (
                <div className="px-6 pb-6 space-y-6">
                  {/* Patient Presentation */}
                  <div className="bg-blue-50 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-blue-900 mb-3">
                      Patient Presentation
                    </h4>
                    <p className="text-blue-800 leading-relaxed">
                      {caseItem.patient}
                    </p>
                  </div>

                  {/* Question */}
                  <div className="bg-green-50 rounded-xl p-6">
                    <h4 className="text-lg font-semibold text-green-900 mb-4">
                      Clinical Question
                    </h4>
                    <p className="text-green-800 mb-4 font-medium">
                      {caseItem.question}
                    </p>

                    <div className="space-y-3">
                      {caseItem.options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleAnswerSelect(caseItem.id, index)}
                          className={`w-full text-left p-4 rounded-lg border transition-colors ${
                            selectedAnswers[caseItem.id] === index
                              ? "border-blue-500 bg-blue-100"
                              : "border-gray-300 hover:bg-gray-50"
                          }`}
                        >
                          <span className="font-medium text-gray-700">
                            {String.fromCharCode(65 + index)}) {option}
                          </span>
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => toggleAnswer(caseItem.id)}
                      className="mt-4 text-green-600 hover:text-green-800 font-medium"
                    >
                      {showAnswers[caseItem.id]
                        ? "Hide Answer"
                        : "Show Answer & Explanation"}
                    </button>

                    {showAnswers[caseItem.id] && (
                      <div className="mt-4 space-y-4">
                        <div className="p-4 rounded-lg border-2 border-green-200 bg-green-50">
                          <div className="flex items-center space-x-2 text-green-800 mb-2">
                            <CheckCircle className="w-5 h-5" />
                            <span className="font-semibold">
                              Correct Answer:
                            </span>
                            <span>
                              {String.fromCharCode(65 + caseItem.correctAnswer)}
                              ) {caseItem.options[caseItem.correctAnswer]}
                            </span>
                          </div>

                          {selectedAnswers[caseItem.id] !== undefined && (
                            <div className="mt-3">
                              {selectedAnswers[caseItem.id] ===
                              caseItem.correctAnswer ? (
                                <div className="flex items-center space-x-2 text-green-700">
                                  <CheckCircle className="w-5 h-5" />
                                  <span className="font-medium">Correct!</span>
                                </div>
                              ) : (
                                <div className="flex items-center space-x-2 text-red-700">
                                  <XCircle className="w-5 h-5" />
                                  <span className="font-medium">
                                    Incorrect. Try again!
                                  </span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="bg-white rounded-xl p-6 border">
                          <h5 className="text-lg font-semibold text-gray-900 mb-3">
                            Explanation
                          </h5>
                          <p className="text-gray-700 leading-relaxed mb-4">
                            {caseItem.explanation}
                          </p>

                          <h6 className="font-semibold text-gray-900 mb-2">
                            Key Points:
                          </h6>
                          <ul className="space-y-2">
                            {caseItem.keyPoints.map((point, index) => (
                              <li
                                key={index}
                                className="flex items-start space-x-2 text-gray-700"
                              >
                                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <Link
            href="/physiology"
            className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Physiology</span>
          </Link>

          <Link
            href="/calculators"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Continue to Calculators
          </Link>
        </div>
      </main>
    </div>
  );
}
