import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="container mx-auto px-6 py-6">
        <nav className="flex items-center justify-between">
          <div className="text-2xl font-bold text-white">
            📧 Email Command Center
          </div>
          <div className="space-x-4">
            <Link href="/login" className="text-gray-300 hover:text-white transition">
              Login
            </Link>
            <Link
              href="/signup"
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Turn Emails into
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              {" "}GitHub Issues
            </span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            AI-powered email triage that automatically converts bug reports and feature requests
            into actionable GitHub issues. Powered by Google Gemini.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/signup"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition transform hover:scale-105"
            >
              Start Free →
            </Link>
            <Link
              href="#demo"
              className="border border-gray-600 hover:border-purple-500 text-white px-8 py-4 rounded-xl text-lg font-semibold transition"
            >
              Watch Demo
            </Link>
          </div>

          {/* Feature Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-20">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-left">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold text-white mb-2">AI-Powered Triage</h3>
              <p className="text-gray-400">
                Gemini AI analyzes emails and classifies them as bugs, features, or noise.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-left">
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold text-white mb-2">Auto-Create Issues</h3>
              <p className="text-gray-400">
                Automatically creates GitHub issues with title, description, labels, and priority.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-left">
              <div className="text-4xl mb-4">💬</div>
              <h3 className="text-xl font-bold text-white mb-2">Slack Notifications</h3>
              <p className="text-gray-400">
                Get instant alerts when critical issues are created from emails.
              </p>
            </div>
          </div>

          {/* How It Works */}
          <div className="mt-24" id="demo">
            <h2 className="text-3xl font-bold text-white mb-10">How It Works</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-2xl">
                  📧
                </div>
                <p className="text-white mt-3">Email Arrives</p>
              </div>
              <div className="text-purple-400 text-3xl hidden md:block">→</div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-2xl">
                  🧠
                </div>
                <p className="text-white mt-3">AI Analyzes</p>
              </div>
              <div className="text-purple-400 text-3xl hidden md:block">→</div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-2xl">
                  📝
                </div>
                <p className="text-white mt-3">Issue Created</p>
              </div>
              <div className="text-purple-400 text-3xl hidden md:block">→</div>
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center text-2xl">
                  💬
                </div>
                <p className="text-white mt-3">Team Notified</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto px-6 py-10 border-t border-gray-800">
        <div className="text-center text-gray-500">
          Built with ❤️ using Next.js, Gemini AI, and GitHub API
        </div>
      </footer>
    </div>
  );
}
