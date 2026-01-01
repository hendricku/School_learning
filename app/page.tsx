import Link from "next/link";
import Footer from "@/components/layout/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-[#dadce0] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <svg className="w-8 h-8 text-[#1a73e8]" viewBox="0 0 48 48" fill="currentColor">
                <path d="M24 4L4 14l20 10 20-10L24 4z" />
                <path d="M4 24v10l20 10 20-10V24L24 34 4 24z" opacity="0.6" />
              </svg>
              <span className="text-[22px] text-[#5f6368] font-normal">Classroom</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <Link
                href="#features"
                className="text-[#5f6368] hover:text-[#202124] transition-colors"
              >
                Features
              </Link>
              <Link
                href="#how-it-works"
                className="text-[#5f6368] hover:text-[#202124] transition-colors"
              >
                How it works
              </Link>
              <Link
                href="#"
                className="text-[#5f6368] hover:text-[#202124] transition-colors"
              >
                For Schools
              </Link>
            </div>

            {/* Auth Buttons */}
            <div className="flex items-center gap-3">
              <Link
                href="/admin-login"
                className="px-4 py-2 text-[#5f6368] hover:text-[#202124] transition-colors hidden sm:block"
              >
                Admin
              </Link>
              <Link
                href="/login"
                className="px-4 py-2 text-[#1a73e8] font-medium hover:bg-[#f1f3f4] rounded-md transition-colors"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className="px-4 py-2 bg-[#1a73e8] text-white font-medium rounded-md hover:bg-[#1557b0] hover:shadow-md transition-all"
              >
                Get started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-normal text-[#202124] leading-tight">
                Where teaching and learning come together
              </h1>
              <p className="mt-6 text-lg text-[#5f6368] leading-relaxed">
                Classroom helps educators create engaging learning experiences they 
                can personalize, manage, and measure. Part of Google Workspace for 
                Education, it empowers educators to enhance their impact and prepare 
                students for the future.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link
                  href="/signup"
                  className="px-8 py-3 bg-[#1a73e8] text-white font-medium rounded-md hover:bg-[#1557b0] hover:shadow-md transition-all text-center"
                >
                  Sign up for free
                </Link>
                <Link
                  href="/login"
                  className="px-8 py-3 border border-[#dadce0] text-[#1a73e8] font-medium rounded-md hover:bg-[#f1f3f4] transition-colors text-center"
                >
                  Go to Classroom
                </Link>
              </div>
            </div>

            {/* Right Illustration */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-lg p-6 space-y-4">
                {/* Mock Class Cards */}
                <div className="flex gap-4">
                  <div className="flex-1 h-32 bg-[#1e8e3e] rounded-lg p-4 text-white">
                    <p className="font-medium">Biology 101</p>
                    <p className="text-sm opacity-80">Period 1</p>
                  </div>
                  <div className="flex-1 h-32 bg-[#1a73e8] rounded-lg p-4 text-white">
                    <p className="font-medium">Mathematics</p>
                    <p className="text-sm opacity-80">Period 2</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-1 h-32 bg-[#9334e6] rounded-lg p-4 text-white">
                    <p className="font-medium">History</p>
                    <p className="text-sm opacity-80">Period 3</p>
                  </div>
                  <div className="flex-1 h-32 bg-[#ea8600] rounded-lg p-4 text-white">
                    <p className="font-medium">English</p>
                    <p className="text-sm opacity-80">Period 4</p>
                  </div>
                </div>
              </div>
              {/* Floating Elements */}
              <div className="absolute -left-4 top-8 bg-white p-3 rounded-lg shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#e6f4ea] rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#1e8e3e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-sm text-[#3c4043]">Submitted</span>
                </div>
              </div>
              <div className="absolute -right-4 bottom-8 bg-white p-3 rounded-lg shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-[#e8f0fe] rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-[#1a73e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <span className="text-sm text-[#3c4043]">New assignment</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-normal text-[#202124]">
              Everything you need to teach and learn
            </h2>
            <p className="mt-4 text-lg text-[#5f6368] max-w-2xl mx-auto">
              Classroom brings all your learning tools together in one place.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                ),
                title: "Easy to use",
                description: "Set up classes, create assignments, and communicate with students—all in one place.",
                color: "#1a73e8",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
                title: "Collaborate anywhere",
                description: "Real-time collaboration helps students and teachers work together from anywhere.",
                color: "#1e8e3e",
              },
              {
                icon: (
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
                title: "Track progress",
                description: "Grade assignments, view class analytics, and give feedback to help students succeed.",
                color: "#9334e6",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-8 bg-[#f8f9fa] rounded-2xl hover:shadow-lg transition-shadow"
              >
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${feature.color}15`, color: feature.color }}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl font-medium text-[#202124] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[#5f6368]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 bg-[#f8f9fa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-normal text-[#202124]">
              Get started in minutes
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Create a class", desc: "Set up your class in seconds" },
              { step: "2", title: "Invite students", desc: "Share a code or send invitations" },
              { step: "3", title: "Start teaching", desc: "Post announcements and assignments" },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-[#1a73e8] text-white rounded-full flex items-center justify-center text-2xl font-medium mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-medium text-[#202124] mb-2">{item.title}</h3>
                <p className="text-[#5f6368]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-normal text-[#202124]">
              Who are you?
            </h2>
            <p className="mt-4 text-lg text-[#5f6368]">
              Choose your role to get started
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Link
              href="/signup?role=student"
              className="p-8 bg-[#f8f9fa] rounded-2xl hover:shadow-lg transition-all hover:scale-[1.02] text-center group"
            >
              <div className="w-20 h-20 bg-[#1a73e8] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#1557b0] transition-colors">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <h3 className="text-xl font-medium text-[#202124] mb-2">I&apos;m a Student</h3>
              <p className="text-[#5f6368]">Join classes and submit assignments</p>
            </Link>

            <Link
              href="/signup?role=teacher"
              className="p-8 bg-[#f8f9fa] rounded-2xl hover:shadow-lg transition-all hover:scale-[1.02] text-center group"
            >
              <div className="w-20 h-20 bg-[#1e8e3e] rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#137333] transition-colors">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <h3 className="text-xl font-medium text-[#202124] mb-2">I&apos;m a Teacher</h3>
              <p className="text-[#5f6368]">Create classes and manage coursework</p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#1a73e8]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-normal text-white mb-6">
            Ready to transform your classroom?
          </h2>
          <p className="text-lg text-white/80 mb-8">
            Join millions of educators and students using Classroom today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="px-8 py-3 bg-white text-[#1a73e8] font-medium rounded-md hover:shadow-lg transition-all"
            >
              Get started for free
            </Link>
            <Link
              href="/login"
              className="px-8 py-3 border border-white text-white font-medium rounded-md hover:bg-white/10 transition-colors"
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
