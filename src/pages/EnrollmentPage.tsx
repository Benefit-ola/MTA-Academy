"use client";

import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

/* ---------------- TYPES ---------------- */
type Program = {
  id: number;
  tag: string;
  title: string;
  description: string;
};

const programs: Program[] = [
  {
    id: 1,
    tag: "Flagship Program",
    title: "Full-Stack Architectural Design",
    description: "24-week immersive experience in software excellence.",
  },
  {
    id: 2,
    tag: "Professional Cert",
    title: "Advanced AI & Machine Learning",
    description: "Master the cognitive frontier in 12 specialized modules.",
  },
  {
    id: 3,
    tag: "Executive Workshop",
    title: "The CTO's Strategy Playbook",
    description: "High-level leadership and scaling for senior tech leads.",
  },
];

/* ---------------- PRICE MAP ---------------- */
const priceMap: Record<number, number> = {
  1: 12400,
  2: 9800,
  3: 15000,
};


/* ---------------- PAGE ---------------- */
const EnrollmentPage: React.FC = () => {
  const [selectedProgram, setSelectedProgram] = useState<number>(1);
  const [step, setStep] = useState(2);
  const handlePrevStep = () => {
  setStep((prev) => Math.max(prev - 1, 1));
};

const handleNextStep = () => {
  setStep((prev) => Math.min(prev + 1, 3));
};

  const selected = programs.find((p) => p.id === selectedProgram);
  const price = priceMap[selectedProgram];

  return (
    <main className="min-h-screen py-20 px-6 mx-auto">
      <div className="max-w-6xl">

        {/* HEADER */}
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-4">
            Secure your future.
          </h1>
          <p className="text-lg text-gray-500 max-w-xl leading-relaxed">
            Begin your journey towards intellectual mastery. Complete your
            enrollment details to join the next cohort.
          </p>
        </div>

        {/* PROGRESS */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-4 text-xs font-bold uppercase tracking-widest">
            <span className="text-[#6200EE]">Step 02 of 03</span>
            <span className="text-gray-400">Program Selection</span>
          </div>

          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full w-2/3 bg-gradient-to-r from-[#6200EE] to-[#6200EE]/50 rounded-full shadow-lg" />
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* LEFT */}
          <div className="lg:col-span-8 space-y-12">

            <div className="bg-white p-8 rounded-xl shadow-md border">

              {/* STEP 1 */}
              
              <div className="mb-10 border-b pb-6 opacity-60">
                <div className="flex justify-between mb-4">
                  <h3 className="text-xs uppercase font-bold tracking-widest text-gray-400">
                    ✓ Personal Details
                  </h3>
                  <button className="text-[#6200EE] text-xs hover:underline">
                    Edit
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-400">Full Name</p>
                    <p className="font-semibold">Julian Sterling</p>
                  </div>
                  <div>
                    <p className="text-gray-400">Email</p>
                    <p className="font-semibold">julian.s@academy.edu</p>
                  </div>
                </div>
              </div>

              {/* STEP 2 */}
              <div>
                <h2 className="text-2xl font-bold mb-6">
                  Select your discipline.
                </h2>

                <div className="space-y-4">
                  {programs.map((program) => {
                    const isActive = selectedProgram === program.id;

                    return (
                      <button
                        key={program.id}
                        type="button"
                        onClick={() => setSelectedProgram(program.id)}
                       className={`w-full text-left p-6 rounded-xl border-2 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg ${
  isActive
    ? "border-[#6200EE] bg-[#6200EE]/10"
    : "border-gray-200 hover:border-[#6200EE] hover:bg-[#6200EE]/5"
}`}
                      >
                        <div className="flex justify-between items-start">

                          <div>
                            <span
                              className={`text-[10px] px-2 py-1 rounded mb-2 inline-block font-bold uppercase ${
                                isActive
                                  ? "bg-[#6200EE]/20 text-[#6200EE]"
                                  : "bg-gray-100 text-gray-500"
                              }`}
                            >
                              {program.tag}
                            </span>

                            <h4 className="font-semibold text-lg">
                              {program.title}
                            </h4>

                            <p className="text-sm text-gray-500">
                              {program.description}
                            </p>
                          </div>

                          {/* RADIO */}
                          <div
                            className={`h-6 w-6 rounded-full border-2 flex items-center justify-center ${
                              isActive
                                ? "border-[#6200EE]"
                                : "border-gray-300"
                            }`}
                          >
                            {isActive && (
                              <div className="h-3 w-3 bg-[#6200EE]   rounded-full" />
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ACTIONS */}
             {/* ACTIONS */}
<div className="mt-10 pt-6 border-t flex justify-between items-center">
  
  {/* PREVIOUS */}
  <button
    onClick={handlePrevStep}
    disabled={step === 1}
    className={`text-sm font-semibold transition ${
      step === 1
        ? "text-gray-300 cursor-not-allowed"
        : "text-gray-500 hover:text-black"
    }`}
  >
    ← Previous Step
  </button>

  {/* NEXT */}
  <button
    onClick={handleNextStep}
    disabled={!selectedProgram}
    className="bg-[#6200EE] text-white px-8 py-3 rounded-full cursor-pointer font-semibold shadow-lg hover:shadow-xl transition disabled:opacity-50 disabled:cursor-not-allowed"
  >
    {step === 3 ? "Finish" : "Continue to payment"}
  </button>
</div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-4 space-y-6">

            {/* SUMMARY */}
            <div className="bg-black text-white p-6 rounded-xl shadow-xl">
              <h3 className="text-lg font-bold mb-4 text-[#6200EE]">
                Investment Summary
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Selected Program</span>
                  <span>{selected?.title}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-400">Standard Tuition</span>
                  <span>${price}</span>
                </div>

                <div className="flex justify-between text-gray-400">
                  <span>Early Enrollment (10%)</span>
                  <span>- ${Math.round(price * 0.1)}</span>
                </div>
              </div>

              <div className="border-t border-gray-700 mt-6 pt-4 flex justify-between items-end">
                <div>
                  <p className="text-xs text-gray-400">Total</p>
                  <p className="text-2xl font-bold">
                    ${Math.round(price * 0.9)}
                  </p>
                </div>

                <div className="text-right text-sm">
                  <p className="text-gray-400">12x payments</p>
                  <p>${Math.round(price * 0.9 / 12)}/mo</p>
                </div>
              </div>
            </div>

            {/* TESTIMONIAL */}
            <div className="bg-gray-100 p-5 rounded-xl">

              <div className="flex gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar key={i} className="text-[#6200EE] text-lg" />
                ))}
              </div>

              <p className="text-sm italic text-gray-600 mb-4">
                "The curriculum is exceptionally deep. This isn't just a course;
                it's a shift in how you think about engineering."
              </p>

              <div className="flex items-center gap-3">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjCEYuSj-kWe5teXwJZRDi6tZKdOMwFXoVonrdK8yjZBdI6sjKndSTCK5JhPbDAEfi6NhQdsZbsuw7nMFLcLTcGNs5JmnPisMTHeQtLRD8Yq4XXSQab1cuGx6mBZSbXYtnL9eKOi8_Ksvhkuc5SBuzE-1aCVPtGpVFoZqwXakrgqK9UhX5iqDAa2DUDiAi0JqHIWuXuSVr36w4GjoI6GZru9sD5gENXonudGTTNG5C_B22J84V2kgSs8bhvEkcYfI-5w2UdxU8VCbY"
                  alt="Student"
                  className="w-8 h-8 rounded-full object-cover"
                />

                <div>
                  <p className="text-xs font-semibold">David Chen</p>
                  <p className="text-[10px] text-gray-500 uppercase">
                    Cohort 08 Alumni
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
};

export default EnrollmentPage;