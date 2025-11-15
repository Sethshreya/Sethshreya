"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function MatchDetail() {
  const params = useParams();
  const [joined, setJoined] = useState(false);

  // Mock match data
  const match = {
    id: params.id,
    sport: "Cricket",
    type: "outdoor",
    location: "Sector 18 Cricket Ground, Noida",
    fullAddress: "Sector 18, Noida, Uttar Pradesh 201301",
    date: "2025-11-16",
    time: "06:00 AM",
    playersNeeded: 11,
    currentPlayers: 8,
    isPremium: false,
    hostName: "Rahul Kumar",
    hostRating: 4.8,
    hostMatches: 45,
    verified: true,
    gender: "male",
    description: "Looking for enthusiastic players for a friendly cricket match. All skill levels welcome!",
    rules: ["Bring your own equipment", "Be on time", "Respect all players", "Follow safety guidelines"],
    players: [
      { name: "Rahul Kumar", rating: 4.8, verified: true, role: "Host" },
      { name: "Amit Singh", rating: 4.6, verified: true, role: "Player" },
      { name: "Vikram Reddy", rating: 4.7, verified: true, role: "Player" },
      { name: "Rohan Sharma", rating: 4.5, verified: false, role: "Player" },
      { name: "Karan Patel", rating: 4.9, verified: true, role: "Player" },
      { name: "Arjun Mehta", rating: 4.4, verified: true, role: "Player" },
      { name: "Sanjay Kumar", rating: 4.8, verified: true, role: "Player" },
      { name: "Deepak Verma", rating: 4.6, verified: false, role: "Player" },
    ]
  };

  const handleJoin = () => {
    setJoined(true);
  };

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
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Match Header */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-green-500 p-8 text-white">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-5xl mb-3">🏏</div>
                    <h1 className="text-3xl font-bold mb-2">{match.sport} Match</h1>
                    <p className="text-white/90 capitalize">{match.type} • {match.gender}</p>
                  </div>
                  {match.isPremium && (
                    <span className="bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full text-sm font-semibold">
                      Premium Match
                    </span>
                  )}
                </div>
              </div>

              <div className="p-8 space-y-6">
                {/* Quick Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">
                      📅
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Date</div>
                      <div className="font-semibold">{match.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">
                      🕐
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Time</div>
                      <div className="font-semibold">{match.time}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl">
                      👥
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Players</div>
                      <div className="font-semibold">{match.currentPlayers}/{match.playersNeeded}</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-2xl">
                      📍
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Location</div>
                      <div className="font-semibold">Verified</div>
                    </div>
                  </div>
                </div>

                {/* Progress */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Match Filling Up</span>
                    <span className="font-semibold">{Math.round((match.currentPlayers / match.playersNeeded) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-green-500 h-3 rounded-full transition-all"
                      style={{ width: `${(match.currentPlayers / match.playersNeeded) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="font-bold text-lg mb-2">About This Match</h3>
                  <p className="text-gray-600">{match.description}</p>
                </div>

                {/* Location */}
                <div>
                  <h3 className="font-bold text-lg mb-2">Location</h3>
                  <div className="bg-gray-100 rounded-lg p-4">
                    <p className="font-semibold mb-1">{match.location}</p>
                    <p className="text-sm text-gray-600">{match.fullAddress}</p>
                    <div className="mt-3 flex items-center space-x-2">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                        ✓ Verified Location
                      </span>
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                        🛡️ Safe Zone
                      </span>
                    </div>
                  </div>
                </div>

                {/* Rules */}
                <div>
                  <h3 className="font-bold text-lg mb-2">Match Rules</h3>
                  <ul className="space-y-2">
                    {match.rules.map((rule, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-500 mr-2">✓</span>
                        <span className="text-gray-600">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Players List */}
                <div>
                  <h3 className="font-bold text-lg mb-3">Players Joined ({match.currentPlayers})</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {match.players.map((player, index) => (
                      <div key={index} className="flex items-center space-x-3 bg-gray-50 rounded-lg p-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center text-white font-semibold">
                          {player.name[0]}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-sm flex items-center">
                            {player.name}
                            {player.verified && <span className="ml-1 text-blue-500">✓</span>}
                            {player.role === "Host" && (
                              <span className="ml-2 bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">
                                Host
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-gray-500">{player.rating}⭐</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Host Info */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">Match Host</h3>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center text-white text-2xl font-semibold">
                  {match.hostName[0]}
                </div>
                <div>
                  <div className="font-bold flex items-center">
                    {match.hostName}
                    {match.verified && <span className="ml-1 text-blue-500">✓</span>}
                  </div>
                  <div className="text-sm text-gray-500">{match.hostRating}⭐ • {match.hostMatches} matches</div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Trust Score</span>
                  <span className="font-semibold">{match.hostRating}/5.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Matches Hosted</span>
                  <span className="font-semibold">{match.hostMatches}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Verification</span>
                  <span className="font-semibold text-green-600">✓ Verified</span>
                </div>
              </div>
              <button className="w-full mt-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                View Profile
              </button>
            </div>

            {/* Join Action */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="mb-4">
                <div className="text-2xl font-bold text-gray-900">
                  {match.isPremium ? "₹50" : "Free"}
                </div>
                <div className="text-sm text-gray-500">
                  {match.isPremium ? "Premium Match Fee" : "No joining fee"}
                </div>
              </div>

              {!joined ? (
                <button
                  onClick={handleJoin}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Join This Match
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="bg-green-50 border-2 border-green-500 rounded-lg p-4 text-center">
                    <div className="text-3xl mb-2">✓</div>
                    <div className="font-semibold text-green-700">You're In!</div>
                    <div className="text-sm text-green-600">See you at the match</div>
                  </div>
                  <button className="w-full py-3 bg-red-100 text-red-600 rounded-lg font-semibold hover:bg-red-200 transition-colors">
                    Leave Match
                  </button>
                </div>
              )}

              <div className="mt-4 space-y-2">
                <button className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center">
                  <span className="mr-2">📍</span>
                  Get Directions
                </button>
                <button className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center">
                  <span className="mr-2">📅</span>
                  Add to Calendar
                </button>
                <button className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center">
                  <span className="mr-2">🔔</span>
                  Set Reminder
                </button>
              </div>
            </div>

            {/* Safety Info */}
            <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-3 flex items-center">
                <span className="mr-2">🛡️</span>
                Safety Features
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-gray-700">Verified location</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-gray-700">Verified host</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-gray-700">SOS button available</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-2">✓</span>
                  <span className="text-gray-700">GPS tracking enabled</span>
                </li>
              </ul>
              <Link
                href="/safety"
                className="block w-full mt-4 py-2 bg-white text-blue-600 rounded-lg font-semibold text-center hover:shadow-md transition-all"
              >
                Safety Center
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
