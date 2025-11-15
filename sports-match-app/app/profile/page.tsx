"use client";

import { useState } from "react";
import Link from "next/link";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"overview" | "stats" | "settings">("overview");
  
  const user = {
    name: "Shreya Seth",
    phone: "+91 9876543210",
    email: "sethshreya81@gmail.com",
    gender: "female",
    trustScore: 4.7,
    matchesPlayed: 23,
    matchesHosted: 5,
    memberSince: "2025-01-15",
    subscription: "Gold",
    verified: true,
    preferredSports: ["Cricket", "Badminton", "Chess"],
    bio: "Passionate sports enthusiast looking to connect with fellow players!",
  };

  const recentMatches = [
    { sport: "Cricket", date: "2025-11-15", rating: 5, location: "Sector 18" },
    { sport: "Badminton", date: "2025-11-14", rating: 4, location: "PlayZone" },
    { sport: "Football", date: "2025-11-13", rating: 5, location: "JN Stadium" },
  ];

  const reviews = [
    { from: "Rahul Kumar", rating: 5, comment: "Great player! Very punctual and friendly.", date: "2025-11-15" },
    { from: "Priya Sharma", rating: 4, comment: "Good sportsmanship. Would play again!", date: "2025-11-14" },
    { from: "Amit Singh", rating: 5, comment: "Excellent team player!", date: "2025-11-13" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 transition-colors">
              ← Back to Dashboard
            </Link>
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              ⚽ SportMatch
            </Link>
            <div className="w-32"></div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center text-white text-5xl font-bold mb-4">
                {user.name[0]}
              </div>
              <h2 className="text-2xl font-bold mb-1 flex items-center justify-center">
                {user.name}
                {user.verified && <span className="ml-2 text-blue-500">✓</span>}
              </h2>
              <p className="text-gray-600 mb-4">{user.email}</p>
              
              {/* Trust Score */}
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg p-4 mb-4">
                <div className="text-white text-sm mb-1">Trust Score</div>
                <div className="text-white text-4xl font-bold">{user.trustScore}⭐</div>
              </div>

              {/* Subscription Badge */}
              <div className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white px-4 py-2 rounded-full font-semibold mb-4 inline-block">
                🥇 {user.subscription} Member
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-blue-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-blue-600">{user.matchesPlayed}</div>
                  <div className="text-sm text-gray-600">Matches</div>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-green-600">{user.matchesHosted}</div>
                  <div className="text-sm text-gray-600">Hosted</div>
                </div>
              </div>

              <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                Edit Profile
              </button>
            </div>

            {/* Verification Status */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">Verification Status</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Phone Number</span>
                  <span className="text-green-600 font-semibold">✓ Verified</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Email Address</span>
                  <span className="text-green-600 font-semibold">✓ Verified</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">ID Verification</span>
                  <span className="text-gray-400">○ Pending</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Address Proof</span>
                  <span className="text-gray-400">○ Pending</span>
                </div>
              </div>
              <button className="w-full mt-4 py-2 bg-blue-100 text-blue-600 rounded-lg font-semibold hover:bg-blue-200 transition-colors">
                Complete Verification
              </button>
            </div>

            {/* Preferred Sports */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">Preferred Sports</h3>
              <div className="flex flex-wrap gap-2">
                {user.preferredSports.map((sport, index) => (
                  <span key={index} className="bg-gradient-to-r from-blue-100 to-green-100 text-gray-700 px-4 py-2 rounded-full text-sm font-semibold">
                    {sport}
                  </span>
                ))}
              </div>
              <button className="w-full mt-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                Edit Sports
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <div className="bg-white rounded-lg p-2 shadow-md flex space-x-2">
              <button
                onClick={() => setActiveTab("overview")}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === "overview"
                    ? "bg-gradient-to-r from-blue-600 to-green-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab("stats")}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === "stats"
                    ? "bg-gradient-to-r from-blue-600 to-green-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                Statistics
              </button>
              <button
                onClick={() => setActiveTab("settings")}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  activeTab === "settings"
                    ? "bg-gradient-to-r from-blue-600 to-green-600 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                Settings
              </button>
            </div>

            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Bio */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold mb-4">About Me</h3>
                  <p className="text-gray-600 mb-4">{user.bio}</p>
                  <button className="text-blue-600 hover:text-blue-700 font-semibold">
                    Edit Bio
                  </button>
                </div>

                {/* Recent Matches */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold mb-6">Recent Matches</h3>
                  <div className="space-y-4">
                    {recentMatches.map((match, index) => (
                      <div key={index} className="flex items-center justify-between border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center text-2xl">
                            {match.sport === "Cricket" ? "🏏" : match.sport === "Badminton" ? "🏸" : "⚽"}
                          </div>
                          <div>
                            <div className="font-semibold">{match.sport}</div>
                            <div className="text-sm text-gray-500">{match.location} • {match.date}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-yellow-500 font-semibold">{match.rating}⭐</div>
                          <div className="text-xs text-gray-500">Rating</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reviews */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold mb-6">Reviews from Players</h3>
                  <div className="space-y-4">
                    {reviews.map((review, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center text-white font-semibold">
                              {review.from[0]}
                            </div>
                            <div>
                              <div className="font-semibold">{review.from}</div>
                              <div className="text-sm text-gray-500">{review.date}</div>
                            </div>
                          </div>
                          <div className="text-yellow-500 font-semibold">{review.rating}⭐</div>
                        </div>
                        <p className="text-gray-600 text-sm">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Statistics Tab */}
            {activeTab === "stats" && (
              <div className="space-y-6">
                {/* Overall Stats */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold mb-6">Overall Statistics</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-6">
                      <div className="text-4xl font-bold text-blue-600 mb-2">{user.matchesPlayed}</div>
                      <div className="text-gray-700 font-semibold">Total Matches</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6">
                      <div className="text-4xl font-bold text-green-600 mb-2">{user.matchesHosted}</div>
                      <div className="text-gray-700 font-semibold">Matches Hosted</div>
                    </div>
                    <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg p-6">
                      <div className="text-4xl font-bold text-yellow-600 mb-2">{user.trustScore}</div>
                      <div className="text-gray-700 font-semibold">Trust Score</div>
                    </div>
                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6">
                      <div className="text-4xl font-bold text-purple-600 mb-2">95%</div>
                      <div className="text-gray-700 font-semibold">Attendance Rate</div>
                    </div>
                  </div>
                </div>

                {/* Sport-wise Breakdown */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold mb-6">Sport-wise Breakdown</h3>
                  <div className="space-y-4">
                    {[
                      { sport: "Cricket", matches: 12, icon: "🏏" },
                      { sport: "Badminton", matches: 7, icon: "🏸" },
                      { sport: "Football", matches: 4, icon: "⚽" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="text-3xl">{item.icon}</div>
                          <div className="font-semibold">{item.sport}</div>
                        </div>
                        <div className="flex items-center space-x-4">
                          <div className="text-gray-600">{item.matches} matches</div>
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
                              style={{ width: `${(item.matches / user.matchesPlayed) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold mb-6">Achievements</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {[
                      { title: "Early Bird", description: "Joined 20+ matches", icon: "🐦" },
                      { title: "Team Player", description: "5-star rating from 10+ players", icon: "🤝" },
                      { title: "Host Master", description: "Hosted 5+ matches", icon: "🏆" },
                      { title: "Verified Pro", description: "Completed all verifications", icon: "✓" },
                    ].map((achievement, index) => (
                      <div key={index} className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-4 flex items-center space-x-3">
                        <div className="text-4xl">{achievement.icon}</div>
                        <div>
                          <div className="font-semibold">{achievement.title}</div>
                          <div className="text-sm text-gray-600">{achievement.description}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="space-y-6">
                {/* Account Settings */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold mb-6">Account Settings</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                      <input
                        type="text"
                        defaultValue={user.name}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        defaultValue={user.email}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                      <input
                        type="tel"
                        defaultValue={user.phone}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        disabled
                      />
                    </div>
                    <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                      Save Changes
                    </button>
                  </div>
                </div>

                {/* Privacy Settings */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold mb-6">Privacy Settings</h3>
                  <div className="space-y-4">
                    {[
                      { label: "Show my profile to other players", checked: true },
                      { label: "Allow match invitations", checked: true },
                      { label: "Share my location during matches", checked: true },
                      { label: "Receive email notifications", checked: false },
                    ].map((setting, index) => (
                      <div key={index} className="flex items-center justify-between py-3 border-b border-gray-200">
                        <span className="text-gray-700">{setting.label}</span>
                        <button
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            setting.checked ? "bg-green-500" : "bg-gray-300"
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              setting.checked ? "translate-x-6" : "translate-x-1"
                            }`}
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subscription */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <h3 className="text-2xl font-bold mb-4">Subscription</h3>
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-lg p-6 text-white mb-4">
                    <div className="text-sm mb-1">Current Plan</div>
                    <div className="text-3xl font-bold mb-2">🥇 Gold</div>
                    <div className="text-sm">₹99/month • Renews on Dec 15, 2025</div>
                  </div>
                  <div className="space-y-2">
                    <Link href="/#pricing" className="block w-full py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold text-center hover:shadow-lg transition-all">
                      Upgrade to Platinum
                    </Link>
                    <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                      Manage Subscription
                    </button>
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-red-600 mb-4">Danger Zone</h3>
                  <p className="text-gray-600 mb-4">
                    Once you delete your account, there is no going back. Please be certain.
                  </p>
                  <button className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors">
                    Delete Account
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
