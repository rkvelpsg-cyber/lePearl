"use client";

import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import Image from "next/image";
import Link from "next/link";
import {
  Video,
  FileText,
  Target,
  ClipboardCheck,
  BookOpen,
  GraduationCap,
  Play,
  Check,
  MessageCircle,
  Trophy,
} from "lucide-react";
import { CoursePageHeader } from "@/components/CoursePageHeader";
import { CoursePageFooter } from "@/components/CoursePageFooter";
import { OnlineCourseHighlights } from "@/components/OnlineCourseHighlights";
import {
  vidwanPackages,
  vidwanPaymentOptions,
} from "@/lib/studentRegistration";

const WHATSAPP_BASE = "https://wa.me/919994990639";

function buildWhatsAppLink(packageName?: string) {
  const text = packageName
    ? `Hello, I want to reserve my seat in the Vidwan Batch (${packageName} package) for the UPESSC Inter-College Principal exam. Please share payment and joining details.`
    : "Hello, I want details about the Vidwan Batch for the UPESSC Inter-College Principal exam.";
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
}

function Header() {
  const scrollToEnrollment = () => {
    document
      .getElementById("enrollment")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return <CoursePageHeader onEnroll={scrollToEnrollment} />;
}

function HeroSection() {
  const scrollToEnrollment = () => {
    document
      .getElementById("enrollment")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative bg-gradient-to-br from-teal-800 via-cyan-700 to-teal-800 text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1718327453695-4d32b94c90a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3R1ZGVudHMlMjBzdHVkeWluZyUyMGxpYnJhcnl8ZW58MXx8fHwxNzczMjkyNjUyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="College students studying"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 inline-flex items-center rounded-full bg-yellow-500/20 border border-yellow-400/40 px-5 py-2 text-sm sm:text-base font-semibold text-yellow-300">
            UPESSC Adv. 08/2026 &nbsp;|&nbsp; विज्ञापन संख्या 08/2026
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
            Vidwan Batch,{" "}
            <span className="text-yellow-400">
              Inter-College Principal Examination Preparation Programme
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-blue-100 mb-4">
            इंटर कॉलेज प्रधानाचार्य परीक्षा की संपूर्ण तैयारी
          </p>

          <p className="text-lg sm:text-xl text-blue-100 mb-10 max-w-3xl mx-auto">
            Live classes from Monday to Saturday, recorded lectures, readable
            PDF study material and a complete test series — everything you need
            to prepare for the Uttar Pradesh Education Service Selection
            Commission Principal exam, in one programme.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={scrollToEnrollment}
              className="bg-yellow-500 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-all duration-300 hover:scale-105 shadow-xl"
            >
              Choose Your Plan
            </button>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all duration-300"
            >
              Ask on WhatsApp
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5 text-yellow-400" />
              </div>
              <span className="text-sm sm:text-base font-medium">
                20 Full-Length Mocks
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center">
                <FileText className="w-5 h-5 text-yellow-400" />
              </div>
              <span className="text-sm sm:text-base font-medium">
                12 Unit-Wise Mocks
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center">
                <Target className="w-5 h-5 text-yellow-400" />
              </div>
              <span className="text-sm sm:text-base font-medium">
                8 Weekly Tests
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center">
                <Video className="w-5 h-5 text-yellow-400" />
              </div>
              <span className="text-sm sm:text-base font-medium">
                6 Live Classes / Week
              </span>
            </div>
          </div>

          <p className="mt-10 text-sm sm:text-base text-blue-100">
            ✦ Comprehensive Preparation &nbsp; ✦ Smart Practice &nbsp; ✦ Better
            Results &nbsp; ✦ Your Success, Our Commitment!
          </p>
        </div>
      </div>
    </section>
  );
}

function PricingSection() {
  const packageDetails = {
    foundation: {
      tagline: "Full guided preparation with live teaching",
      features: [
        "Live Classes (Mon–Sat)",
        "Recorded Classes",
        "Readable PDF Study Materials",
        "8 Weekly Tests",
        "12 Unit-Wise Mock Tests",
        "20 Full-Length Mock Tests",
      ],
      popular: true,
    },
    target: {
      tagline: "Study material + complete test series",
      features: [
        "Readable PDF Study Materials",
        "12 Unit-Wise Mock Tests",
        "20 Full-Length Mock Tests",
      ],
      popular: false,
    },
    abhyas: {
      tagline: "Test series for focused practice",
      features: ["12 Unit-Wise Mock Tests", "20 Full-Length Mock Tests"],
      popular: false,
    },
  };
  const formatFee = (amount: number) =>
    `₹${amount.toLocaleString("en-IN")}`;
  const packages = vidwanPaymentOptions.map((option) => ({
    ...option,
    ...packageDetails[option.packageId],
    title: option.packageTitle,
    popular:
      option.packageId === "foundation" &&
      option.paymentTenure === "full",
    price: formatFee(option.amount),
    paymentDetails:
      option.paymentTenure === "full"
        ? `One-time payment: ${formatFee(option.amount)}`
        : `2 instalments: ${option.instalmentAmounts
            ?.map(formatFee)
            .join(" + ")}`,
  }));

  const comparisonRows: {
    label: string;
    values: [boolean, boolean, boolean];
  }[] = [
    { label: "Live Classes (Mon–Sat)", values: [true, false, false] },
    { label: "Recorded Classes", values: [true, false, false] },
    { label: "Readable PDF Study Materials", values: [true, true, false] },
    { label: "8 Weekly Tests", values: [true, false, false] },
    { label: "12 Unit-Wise Mock Tests", values: [true, true, true] },
    { label: "20 Full-Length Mock Tests", values: [true, true, true] },
    { label: "Installment Option", values: [true, true, false] },
  ];

  return (
    <section id="enrollment" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-bold tracking-widest text-yellow-600 mb-2">
            CHOOSE YOUR PLAN
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-teal-800 mb-4">
            Five Payment Options. One Goal — Selection.
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">
            अपनी ज़रूरत के अनुसार पैकेज चुनिए
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto mb-16">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 flex flex-col ${
                pkg.popular ? "ring-4 ring-yellow-400 md:scale-105" : ""
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-teal-900 px-6 py-2 rounded-full font-bold text-sm shadow-lg whitespace-nowrap">
                    ★ MOST COMPLETE
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-teal-800 mb-2">
                  {pkg.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{pkg.tagline}</p>
                <p className="text-sm text-gray-500">{pkg.paymentLabel}</p>
                <div className="text-4xl font-bold text-teal-800 mb-2">
                  {pkg.price}
                </div>
                <p className="text-gray-600 text-sm">{pkg.paymentDetails}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="flex-shrink-0 w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-green-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/student-registration?mode=paid&course=${encodeURIComponent("Vidwan Batch")}&vidwanFeeOption=${pkg.packageId}&payment=${pkg.paymentTenure}`}
                className={`mt-auto block w-full py-4 rounded-lg font-bold text-lg text-center transition-all duration-300 ${
                  pkg.popular
                    ? "bg-gradient-to-r from-yellow-500 to-yellow-600 text-teal-900 hover:shadow-xl hover:scale-105"
                    : "bg-gradient-to-r from-teal-700 to-cyan-600 text-white hover:shadow-lg hover:scale-105"
                }`}
                style={{ color: "#ffffff" }}
              >
                Enroll Now
              </Link>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto overflow-x-auto rounded-2xl shadow-lg">
          <table className="w-full bg-white text-left">
            <thead>
              <tr className="bg-gradient-to-r from-teal-800 to-cyan-700 text-white">
                <th className="px-6 py-4 font-bold">What you get</th>
                <th className="px-6 py-4 font-bold text-center">Foundation</th>
                <th className="px-6 py-4 font-bold text-center">Target</th>
                <th className="px-6 py-4 font-bold text-center">Abhyas</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, index) => (
                <tr
                  key={row.label}
                  className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                >
                  <td className="px-6 py-4 text-gray-700">{row.label}</td>
                  {row.values.map((value, valueIndex) => (
                    <td key={valueIndex} className="px-6 py-4 text-center">
                      {value ? (
                        <Check className="w-5 h-5 text-green-600 inline" />
                      ) : (
                        <span className="text-gray-400">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="bg-teal-50 font-bold text-teal-800">
                <td className="px-6 py-4">Total Fee</td>
                {vidwanPackages.map((pkg) => (
                  <td key={pkg.id} className="px-6 py-4 text-center">
                    ₹{pkg.totalAmount.toLocaleString("en-IN")}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function WhyVidwanSection() {
  const features = [
    {
      icon: GraduationCap,
      title: "Expert Faculty",
      description:
        "Classes led by experienced teachers who know the UPESSC pattern and teach every unit with clarity.",
    },
    {
      icon: Target,
      title: "Exam-Oriented Approach",
      description:
        "Every class, note and test follows the official syllabus units of the Principal examination.",
    },
    {
      icon: BookOpen,
      title: "Readable PDF Material",
      description:
        "Unit-wise study material you can read on phone or print — revise anytime, anywhere.",
    },
    {
      icon: ClipboardCheck,
      title: "Complete Test Series",
      description:
        "12 unit-wise tests to master each unit, and 20 full-length mocks to build exam-day speed and accuracy.",
    },
    {
      icon: Play,
      title: "Live + Recorded",
      description:
        "Attend live and ask doubts — or watch the recording later if you miss a class (Foundation package).",
    },
    {
      icon: Trophy,
      title: "Better Results",
      description:
        "Regular weekly tests keep you on track, so you know exactly where you stand before the real exam.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-bold tracking-widest text-yellow-600 mb-2">
            WHY VIDWAN BATCH
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-teal-800 mb-4">
            Built for the Principal Exam — Nothing Extra, Nothing Missing
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">
            परीक्षा-केंद्रित तैयारी, अनुभवी मार्गदर्शन
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group p-8 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-yellow-400 hover:-translate-y-2"
              >
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-700 to-cyan-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-8 h-8 text-yellow-400" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-teal-800 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WeeklyRhythmSection() {
  const schedule = [
    { day: "Mon", time: "4:00–5:30 PM", activity: "Live Class" },
    { day: "Tue", time: "4:00–5:30 PM", activity: "Live Class" },
    { day: "Wed", time: "4:00–5:30 PM", activity: "Live Class" },
    { day: "Thu", time: "4:00–5:30 PM", activity: "Live Class" },
    { day: "Fri", time: "4:00–5:30 PM", activity: "Live Class" },
    { day: "Sat", time: "4:00–5:30 PM", activity: "Live Class" },
    { day: "Sun", time: "Holiday", activity: "Mock Test" },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-bold tracking-widest text-yellow-600 mb-2">
            HOW THE BATCH RUNS
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-teal-800 mb-4">
            Your Weekly Rhythm
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">
            सोमवार से शनिवार लाइव कक्षाएँ, रविवार को मॉक टेस्ट
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 max-w-5xl mx-auto mb-10">
          {schedule.map((item) => (
            <div
              key={item.day}
              className={`rounded-xl p-5 text-center shadow-sm border transition-all duration-300 hover:shadow-md ${
                item.day === "Sun"
                  ? "bg-gradient-to-br from-yellow-500 to-yellow-600 text-teal-900 border-yellow-400"
                  : "bg-white text-teal-800 border-gray-100"
              }`}
            >
              <div className="text-lg font-bold mb-1">{item.day}</div>
              <div
                className={`text-xs mb-2 ${
                  item.day === "Sun" ? "text-teal-900/80" : "text-gray-500"
                }`}
              >
                {item.time}
              </div>
              <div className="flex items-center justify-center gap-1 text-sm font-semibold">
                {item.day === "Sun" ? (
                  <ClipboardCheck className="w-4 h-4" />
                ) : (
                  <Video className="w-4 h-4 text-yellow-500" />
                )}
                {item.activity}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-600 max-w-3xl mx-auto">
          Live classes 6 days a week (Monday to Saturday), and a mock test
          every Sunday. Live and recorded classes are part of the Vidwan
          Foundation package.
        </p>
      </div>
    </section>
  );
}

function MentorSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-bold tracking-widest text-yellow-600 mb-2">
            MEET YOUR MENTOR
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-teal-800 mb-4">
            Dr. Prem Shankar Pandey
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto"></div>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-10 max-w-5xl mx-auto">
          <div className="flex-shrink-0">
            <div className="relative h-64 w-64 overflow-hidden rounded-2xl border-4 border-yellow-400 shadow-xl">
              <Image
                src="/PremSir_Photo.jpeg"
                alt="Dr. Prem Shankar Pandey"
                fill
                sizes="256px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="text-center lg:text-left">
            <p className="text-xl font-bold text-teal-800 mb-1">
              Founder &amp; Director, LePearl Education
            </p>
            <p className="text-gray-600 mb-3">
              Doctorate in American English Literature
            </p>
            <p className="font-semibold text-yellow-600 mb-4">
              NTA-NET &nbsp;•&nbsp; GATE &nbsp;•&nbsp; GSET &nbsp;•&nbsp; MHSET
              &nbsp;•&nbsp; KSET &nbsp;•&nbsp; APSET
            </p>
            <p className="text-gray-600 leading-relaxed mb-3">
              Dr. Prem Shankar Pandey founded LePearl Education with one
              mission — Pioneering Human Excellence. He is the author of the
              World Literature in Your Fist book series and guides aspirants
              preparing for teaching examinations such as UPHESC Assistant
              Professor, UP PGT and UP TGT.
            </p>
            <p className="text-teal-800 font-semibold">
              विद्वान बैच में वे स्वयं कक्षाएँ लेते हैं।
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function AdmissionsSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-teal-800 via-cyan-700 to-teal-800 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-bold tracking-widest text-yellow-400 mb-2">
          ADMISSIONS OPEN
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold mb-6">
          Reserve Your Seat in the Vidwan Batch
        </h2>
        <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
          Send your Name, Mobile Number, chosen Package and Payment option
          (One-Time / Two Installments) on WhatsApp. Our team will share
          payment and joining details.
        </p>

        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-yellow-500 text-teal-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-all duration-300 hover:scale-105 shadow-xl"
        >
          <MessageCircle className="w-6 h-6" />
          Message Us on WhatsApp
        </a>

        <p className="mt-8 text-yellow-300 font-semibold">
          आपकी सफलता, हमारी प्रतिबद्धता!
        </p>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      question: "Which exam is the Vidwan Batch for?",
      answer:
        "It prepares you for the Inter-College Principal (प्रधानाचार्य) examination under UPESSC Advertisement No. 08/2026, conducted by the Uttar Pradesh Education Service Selection Commission, Prayagraj.",
    },
    {
      question: "What is the difference between the three packages?",
      answer:
        "Foundation is the complete programme with live and recorded classes, PDF material, weekly tests and all mocks. Target gives you the PDF material and the full mock-test series without classes. Abhyas is the mock-test series only — ideal if you have already studied and want practice.",
    },
    {
      question: "Can I pay in installments?",
      answer:
        "Yes. Foundation can be paid as ₹6,495 + ₹6,495 and Target as ₹4,995 + ₹4,995. Abhyas is a one-time payment of ₹4,495.",
    },
    {
      question: "What if I miss a live class?",
      answer:
        "Live classes run Monday to Saturday, 4:00–5:30 PM. Foundation students also get recorded classes, so you can watch any session you missed.",
    },
    {
      question: "How many tests are included?",
      answer:
        "All packages include 12 unit-wise mock tests and 20 full-length mock tests. Foundation additionally includes 8 weekly tests.",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-bold tracking-widest text-yellow-600 mb-2">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-teal-800 mb-4">
            Common Questions
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto"></div>
          <p className="text-gray-600 mt-4">अक्सर पूछे जाने वाले प्रश्न</p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 p-6 border border-gray-100"
            >
              <h3 className="text-lg font-bold text-teal-800 mb-2">
                Q. {faq.question}
              </h3>
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-center text-xs text-gray-500">
          LePearl Education is an independent coaching institute and is not
          affiliated with UPESSC or the Government of Uttar Pradesh.
        </p>
      </div>
    </section>
  );
}

export default function VidwanBatchPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <WhyVidwanSection />
      <WeeklyRhythmSection />
      <MentorSection />
      <AdmissionsSection />
      <FAQSection />
      <OnlineCourseHighlights />
      <PricingSection />
      <CoursePageFooter />
    </div>
  );
}
