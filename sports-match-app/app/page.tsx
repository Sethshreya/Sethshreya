"use client";

import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                ⚽ SportMatch
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 transition-colors">How It Works</a>
              <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition-colors">Pricing</a>
              <a href="#safety" className="text-gray-700 hover:text-blue-600 transition-colors">Safety</a>
              <Link href="/auth" className="text-gray-700 hover:text-blue-600 transition-colors">Login</Link>
              <Link href="/auth" className="px-6 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-full hover:shadow-lg transition-all">
                Get Started
              </Link>
            </div>
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block text-gray-700 hover:text-blue-600">Features</a>
              <a href="#how-it-works" className="block text-gray-700 hover:text-blue-600">How It Works</a>
              <a href="#pricing" className="block text-gray-700 hover:text-blue-600">Pricing</a>
              <a href="#safety" className="block text-gray-700 hover:text-blue-600">Safety</a>
              <Link href="/auth" className="block text-gray-700 hover:text-blue-600">Login</Link>
              <Link href="/auth" className="block px-6 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-full text-center">
                Get Started
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Find Your Perfect
              <span className="block bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Sports Match
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Connect with players, join teams, and play your favorite sports. 
              From cricket to chess, outdoor to indoor - we've got you covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/auth" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-full text-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105">
                Start Playing Now
              </Link>
              <a href="#how-it-works" className="px-8 py-4 bg-white text-gray-700 rounded-full text-lg font-semibold border-2 border-gray-300 hover:border-blue-600 transition-all">
                Learn More
              </a>
            </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600">50K+</div>
                <div className="text-gray-600 mt-2">Active Players</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600">15+</div>
                <div className="text-gray-600 mt-2">Sports</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600">1000+</div>
                <div className="text-gray-600 mt-2">Daily Matches</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-600">4.8★</div>
                <div className="text-gray-600 mt-2">User Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sports Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Popular Sports</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {[
              { name: "Cricket", emoji: "🏏", color: "bg-blue-100" },
              { name: "Football", emoji: "⚽", color: "bg-green-100" },
              { name: "Badminton", emoji: "🏸", color: "bg-yellow-100" },
              { name: "Tennis", emoji: "🎾", color: "bg-orange-100" },
              { name: "Basketball", emoji: "🏀", color: "bg-red-100" },
              { name: "Pool", emoji: "🎱", color: "bg-purple-100" },
              { name: "Chess", emoji: "♟️", color: "bg-gray-100" },
              { name: "Carrom", emoji: "🎯", color: "bg-pink-100" },
              { name: "Table Tennis", emoji: "🏓", color: "bg-indigo-100" },
              { name: "Volleyball", emoji: "🏐", color: "bg-teal-100" },
            ].map((sport) => (
              <div key={sport.name} className={`${sport.color} rounded-2xl p-6 text-center hover:shadow-lg transition-all transform hover:scale-105 cursor-pointer`}>
                <div className="text-5xl mb-3">{sport.emoji}</div>
                <div className="font-semibold text-gray-800">{sport.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4">Why Choose SportMatch?</h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            We're not just another sports app. We're your trusted partner in finding safe, fun, and competitive matches.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Smart Matchmaking",
                description: "AI-powered algorithm matches you based on location, skill level, time, and preferences.",
                icon: "🎯",
                color: "from-blue-500 to-blue-600"
              },
              {
                title: "Safety First",
                description: "SOS button, live GPS tracking, verified locations, and trust scores for your peace of mind.",
                icon: "🛡️",
                color: "from-green-500 to-green-600"
              },
              {
                title: "Indoor & Outdoor",
                description: "Play anywhere - from cricket grounds to chess cafes. All verified and safe.",
                icon: "🏟️",
                color: "from-purple-500 to-purple-600"
              },
              {
                title: "Trust Scores",
                description: "Rate players and hosts. Build your reputation. Play with reliable people.",
                icon: "⭐",
                color: "from-yellow-500 to-orange-600"
              },
              {
                title: "Expense Sharing",
                description: "Splitwise-style expense calculator. No more awkward money conversations.",
                icon: "💰",
                color: "from-pink-500 to-red-600"
              },
              {
                title: "Free & Premium",
                description: "Start free with ads, upgrade for premium matches and exclusive features.",
                icon: "🎁",
                color: "from-indigo-500 to-purple-600"
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Sign Up", description: "Create your profile with phone verification", icon: "📱" },
              { step: "2", title: "Find Matches", description: "Browse or create matches near you", icon: "🔍" },
              { step: "3", title: "Join & Play", description: "Connect with players and hit the field", icon: "🤝" },
              { step: "4", title: "Rate & Repeat", description: "Build your trust score and play more", icon: "🔄" }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center text-white text-3xl font-bold mb-4">
                  {item.step}
                </div>
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4">Choose Your Plan</h2>
          <p className="text-xl text-gray-600 text-center mb-12">Start free, upgrade anytime</p>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                name: "Free",
                price: "₹0",
                period: "forever",
                features: ["Join free matches", "Basic matchmaking", "Community access", "Ad-supported"],
                color: "from-gray-500 to-gray-600",
                popular: false
              },
              {
                name: "Silver",
                price: "₹49",
                period: "per month",
                features: ["All free features", "Join premium matches", "Priority booking", "Reduced ads"],
                color: "from-gray-400 to-gray-500",
                popular: false
              },
              {
                name: "Gold",
                price: "₹99",
                period: "per month",
                features: ["All Silver features", "Verified badge", "Ad-free experience", "Premium locations"],
                color: "from-yellow-500 to-orange-600",
                popular: true
              },
              {
                name: "Platinum",
                price: "₹199",
                period: "per month",
                features: ["All Gold features", "Priority support", "Exclusive tournaments", "Host benefits"],
                color: "from-purple-500 to-pink-600",
                popular: false
              }
            ].map((plan, index) => (
              <div key={index} className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 ${plan.popular ? 'ring-4 ring-yellow-400' : ''} relative`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center text-3xl mb-4`}>
                  {index === 0 ? "🆓" : index === 1 ? "🥈" : index === 2 ? "🥇" : "💎"}
                </div>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-600">/{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/auth" className={`block w-full py-3 rounded-full text-center font-semibold transition-all ${plan.popular ? 'bg-gradient-to-r from-yellow-500 to-orange-600 text-white hover:shadow-lg' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Section */}
      <section id="safety" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-4">Your Safety is Our Priority</h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            We've built comprehensive safety features to ensure you can play with confidence
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Location Verification",
                description: "Only verified public locations allowed. Private homes are restricted unless verified.",
                icon: "📍"
              },
              {
                title: "SOS Button",
                description: "One-tap emergency alert to your contacts and local authorities.",
                icon: "🚨"
              },
              {
                title: "Live GPS Tracking",
                description: "Share your live location with emergency contacts during matches.",
                icon: "🗺️"
              },
              {
                title: "Trust Scores",
                description: "Rate and review players. See reputation before joining matches.",
                icon: "⭐"
              },
              {
                title: "Phone Verification",
                description: "All users must verify their phone number. Optional ID verification available.",
                icon: "📱"
              },
              {
                title: "Women Safety",
                description: "Female-only match filters, enhanced verification for indoor matches.",
                icon: "👩"
              }
            ].map((item, index) => (
              <div key={index} className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 hover:shadow-lg transition-all">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Play?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of players already using SportMatch to find their perfect game
          </p>
          <Link href="/auth" className="inline-block px-8 py-4 bg-white text-blue-600 rounded-full text-lg font-semibold hover:shadow-xl transition-all transform hover:scale-105">
            Get Started for Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">⚽ SportMatch</h3>
              <p className="text-gray-400">Connecting players, one match at a time.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#safety" className="hover:text-white transition-colors">Safety</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Safety Guidelines</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 SportMatch. All rights reserved. Built with ❤️ for sports lovers.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
