"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Match {
  id: number;
  sport: string;
  type: "outdoor" | "indoor";
  location: string;
  date: string;
  time: string;
  playersNeeded: number;
  currentPlayers: number;
  isPremium: boolean;
  hostName: string;
  hostRating: number;
  verified: boolean;
  gender: "mixed" | "male" | "female";
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<"discover" | "my-matches" | "create">("discover");
  const [filters, setFilters] = useState({
    sport: "all",
    type: "all",
    gender: "all",
    premium: "all",
  });

  const [matches, setMatches] = useState<Match[]>([
    {
      id: 1,
      sport: "Cricket",
      type: "outdoor",
      location: "Sector 18 Cricket Ground, Noida",
      date: "2025-11-16",
      time: "06:00 AM",
      playersNeeded: 11,
      currentPlayers: 8,
      isPremium: false,
      hostName: "Rahul Kumar",
      hostRating: 4.8,
      verified: true,
      gender: "male"
    },
    {
      id: 2,
      sport: "Badminton",
      type: "indoor",
      location: "PlayZone Sports Complex, Delhi",
      date: "2025-11-15",
      time: "07:00 PM",
      playersNeeded: 4,
      currentPlayers: 2,
      isPremium: true,
      hostName: "Priya Sharma",
      hostRating: 4.9,
      verified: true,
      gender: "mixed"
    },
    {
      id: 3,
      sport: "Football",
      type: "outdoor",
      location: "Jawaharlal Nehru Stadium, Delhi",
      date: "2025-11-17",
      time: "05:00 PM",
      playersNeeded: 10,
      currentPlayers: 7,
      isPremium: false,
      hostName: "Amit Singh",
      hostRating: 4.6,
      verified: true,
      gender: "male"
    },
    {
      id: 4,
      sport: "Chess",
      type: "indoor",
      location: "Cafe Chess Club, Connaught Place",
      date: "2025-11-15",
      time: "03:00 PM",
      playersNeeded: 2,
      currentPlayers: 1,
      isPremium: true,
      hostName: "Sneha Patel",
      hostRating: 5.0,
      verified: true,
      gender: "mixed"
    },
    {
      id: 5,
      sport: "Basketball",
      type: "outdoor",
      location: "Siri Fort Sports Complex, Delhi",
      date: "2025-11-16",
      time: "06:30 PM",
      playersNeeded: 10,
      currentPlayers: 6,
      isPremium: false,
      hostName: "Vikram Reddy",
      hostRating: 4.7,
      verified: true,
      gender: "mixed"
    },
    {
      id: 6,
      sport: "Pool",
      type: "indoor",
      location: "Q Bar Lounge, Gurgaon",
      date: "2025-11-15",
      time: "08:00 PM",
      playersNeeded: 4,
      currentPlayers: 3,
      isPremium: true,
      hostName: "Anjali Verma",
      hostRating: 4.8,
      verified: true,
      gender: "female"
    }
  ]);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      router.push("/auth");
    } else {
      setUser(JSON.parse(userData));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  const filteredMatches = matches.filter(match => {
    if (filters.sport !== "all" && match.sport !== filters.sport) return false;
    if (filters.type !== "all" && match.type !== filters.type) return false;
    if (filters.gender !== "all" && match.gender !== filters.gender) return false;
    if (filters.premium === "free" && match.isPremium) return false;
    if (filters.premium === "premium" && !match.isPremium) return false;
    return true;
  });

  const getSportEmoji = (sport: string) => {
    const emojis: { [key: string]: string } = {
      "Cricket": "🏏",
      "Football": "⚽",
      "Badminton": "🏸",
      "Tennis": "🎾",
      "Basketball": "🏀",
      "Pool": "🎱",
      "Chess": "♟️",
      "Carrom": "🎯",
      "Table Tennis": "🏓",
      "Volleyball": "🏐"
    };
    return emojis[sport] || "🎮";
  };

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              ⚽ SportMatch
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/profile" className="text-gray-700 hover:text-blue-600 transition-colors">
                Profile
              </Link>
              <Link href="/safety" className="text-gray-700 hover:text-blue-600 transition-colors">
                🛡️ Safety
              </Link>
              <Link href="/expenses" className="text-gray-700 hover:text-blue-600 transition-colors">
                💰 Expenses
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white mb-8">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name || "Player"}! 👋</h1>
          <p className="text-white/90">Ready to find your next match?</p>
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold">4.7⭐</div>
              <div className="text-sm text-white/80">Trust Score</div>
            </div>
            <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold">23</div>
              <div className="text-sm text-white/80">Matches Played</div>
            </div>
            <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold">Gold</div>
              <div className="text-sm text-white/80">Membership</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 mb-6 bg-white rounded-lg p-2 shadow-md">
          <button
            onClick={() => setActiveTab("discover")}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
              activeTab === "discover"
                ? "bg-gradient-to-r from-blue-600 to-green-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            🔍 Discover Matches
          </button>
          <button
            onClick={() => setActiveTab("my-matches")}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
              activeTab === "my-matches"
                ? "bg-gradient-to-r from-blue-600 to-green-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            📋 My Matches
          </button>
          <button
            onClick={() => setActiveTab("create")}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
              activeTab === "create"
                ? "bg-gradient-to-r from-blue-600 to-green-600 text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            ➕ Create Match
          </button>
        </div>

        {/* Discover Matches Tab */}
        {activeTab === "discover" && (
          <div>
            {/* Filters */}
            <div className="bg-white rounded-lg p-6 shadow-md mb-6">
              <h3 className="font-semibold mb-4">Filters</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Sport</label>
                  <select
                    value={filters.sport}
                    onChange={(e) => setFilters({ ...filters, sport: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="all">All Sports</option>
                    <option value="Cricket">Cricket</option>
                    <option value="Football">Football</option>
                    <option value="Badminton">Badminton</option>
                    <option value="Basketball">Basketball</option>
                    <option value="Chess">Chess</option>
                    <option value="Pool">Pool</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Type</label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="all">All Types</option>
                    <option value="outdoor">Outdoor</option>
                    <option value="indoor">Indoor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Gender</label>
                  <select
                    value={filters.gender}
                    onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="all">All</option>
                    <option value="mixed">Mixed</option>
                    <option value="male">Male Only</option>
                    <option value="female">Female Only</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Tier</label>
                  <select
                    value={filters.premium}
                    onChange={(e) => setFilters({ ...filters, premium: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="all">All Matches</option>
                    <option value="free">Free Only</option>
                    <option value="premium">Premium Only</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Matches Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMatches.map((match) => (
                <div key={match.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden">
                  {/* Match Header */}
                  <div className={`p-4 ${match.isPremium ? 'bg-gradient-to-r from-yellow-400 to-orange-500' : 'bg-gradient-to-r from-blue-500 to-green-500'}`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-3xl mb-1">{getSportEmoji(match.sport)}</div>
                        <h3 className="text-xl font-bold text-white">{match.sport}</h3>
                        <p className="text-white/90 text-sm capitalize">{match.type}</p>
                      </div>
                      {match.isPremium && (
                        <span className="bg-white text-orange-600 px-3 py-1 rounded-full text-xs font-semibold">
                          Premium
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Match Details */}
                  <div className="p-4 space-y-3">
                    <div className="flex items-start">
                      <span className="text-gray-400 mr-2">📍</span>
                      <span className="text-sm text-gray-700">{match.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="text-gray-400 mr-2">📅</span>
                        <span className="text-sm text-gray-700">{match.date}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-gray-400 mr-2">🕐</span>
                        <span className="text-sm text-gray-700">{match.time}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="text-gray-400 mr-2">👥</span>
                        <span className="text-sm text-gray-700">
                          {match.currentPlayers}/{match.playersNeeded} players
                        </span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm text-gray-500 capitalize">{match.gender}</span>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all"
                        style={{ width: `${(match.currentPlayers / match.playersNeeded) * 100}%` }}
                      ></div>
                    </div>

                    {/* Host Info */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center text-white font-semibold mr-2">
                          {match.hostName[0]}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-gray-700 flex items-center">
                            {match.hostName}
                            {match.verified && <span className="ml-1 text-blue-500">✓</span>}
                          </div>
                          <div className="text-xs text-gray-500">{match.hostRating}⭐ Host</div>
                        </div>
                      </div>
                    </div>

                    {/* Join Button */}
                    <Link
                      href={`/match/${match.id}`}
                      className="block w-full py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold text-center hover:shadow-lg transition-all"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {filteredMatches.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-gray-700 mb-2">No matches found</h3>
                <p className="text-gray-600">Try adjusting your filters or create a new match!</p>
              </div>
            )}
          </div>
        )}

        {/* My Matches Tab */}
        {activeTab === "my-matches" && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">My Upcoming Matches</h2>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg">🏏 Cricket - Sector 18 Ground</h3>
                    <p className="text-gray-600 text-sm mt-1">Tomorrow, 6:00 AM</p>
                    <p className="text-gray-500 text-sm mt-1">8/11 players confirmed</p>
                  </div>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                    Confirmed
                  </span>
                </div>
              </div>
              <div className="text-center py-8 text-gray-500">
                <p>You have 1 upcoming match</p>
              </div>
            </div>
          </div>
        )}

        {/* Create Match Tab */}
        {activeTab === "create" && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Create New Match</h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Sport</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                    <option>Cricket</option>
                    <option>Football</option>
                    <option>Badminton</option>
                    <option>Basketball</option>
                    <option>Chess</option>
                    <option>Pool</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Type</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                    <option>Outdoor</option>
                    <option>Indoor</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  placeholder="Enter venue address"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Time</label>
                  <input
                    type="time"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Players Needed</label>
                  <input
                    type="number"
                    placeholder="e.g., 11"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Gender Preference</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none">
                    <option>Mixed</option>
                    <option>Male Only</option>
                    <option>Female Only</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Match Type</label>
                <div className="flex space-x-4">
                  <label className="flex items-center">
                    <input type="radio" name="matchType" value="free" className="mr-2" defaultChecked />
                    <span>Free Match</span>
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="matchType" value="premium" className="mr-2" />
                    <span>Premium Match (₹50 fee)</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Create Match
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
