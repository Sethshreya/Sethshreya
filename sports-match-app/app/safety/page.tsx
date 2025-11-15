"use client";

import { useState } from "react";
import Link from "next/link";

export default function SafetyCenter() {
  const [sosActive, setSosActive] = useState(false);
  const [gpsSharing, setGpsSharing] = useState(false);
  const [emergencyContacts, setEmergencyContacts] = useState([
    { name: "Mom", phone: "+91 9876543210" },
    { name: "Dad", phone: "+91 9876543211" },
  ]);

  const handleSOS = () => {
    setSosActive(true);
    // Simulate SOS alert
    setTimeout(() => {
      alert("SOS Alert sent to emergency contacts and local authorities!");
      setSosActive(false);
    }, 2000);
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
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🛡️</div>
          <h1 className="text-4xl font-bold mb-2">Safety Center</h1>
          <p className="text-xl text-gray-600">Your safety is our top priority</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* SOS Button */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <span className="mr-2">🚨</span>
                Emergency SOS
              </h2>
              <p className="text-gray-600 mb-6">
                In case of emergency, press the SOS button to immediately alert your emergency contacts and local authorities.
              </p>
              <button
                onClick={handleSOS}
                disabled={sosActive}
                className={`w-full py-6 rounded-2xl font-bold text-xl transition-all ${
                  sosActive
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-xl transform hover:scale-105"
                }`}
              >
                {sosActive ? "🚨 ALERT SENT..." : "🚨 PRESS FOR EMERGENCY"}
              </button>
              <p className="text-sm text-gray-500 mt-4 text-center">
                Hold for 3 seconds to activate • False alarms may result in penalties
              </p>
            </div>

            {/* GPS Tracking */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <span className="mr-2">🗺️</span>
                Live GPS Tracking
              </h2>
              <p className="text-gray-600 mb-6">
                Share your live location with emergency contacts during matches for added safety.
              </p>
              <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
                <div>
                  <div className="font-semibold">GPS Sharing</div>
                  <div className="text-sm text-gray-500">
                    {gpsSharing ? "Currently sharing location" : "Not sharing"}
                  </div>
                </div>
                <button
                  onClick={() => setGpsSharing(!gpsSharing)}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                    gpsSharing ? "bg-green-500" : "bg-gray-300"
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                      gpsSharing ? "translate-x-7" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
              {gpsSharing && (
                <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-sm text-green-700">
                    ✓ Your location is being shared with your emergency contacts
                  </p>
                </div>
              )}
            </div>

            {/* Emergency Contacts */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <span className="mr-2">📱</span>
                Emergency Contacts
              </h2>
              <p className="text-gray-600 mb-6">
                Add trusted contacts who will be notified in case of emergency.
              </p>
              <div className="space-y-3 mb-4">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center text-white font-semibold">
                        {contact.name[0]}
                      </div>
                      <div>
                        <div className="font-semibold">{contact.name}</div>
                        <div className="text-sm text-gray-500">{contact.phone}</div>
                      </div>
                    </div>
                    <button className="text-red-500 hover:text-red-700">
                      Remove
                    </button>
                  </div>
                ))}
              </div>
              <button className="w-full py-3 bg-blue-100 text-blue-600 rounded-lg font-semibold hover:bg-blue-200 transition-colors">
                + Add Emergency Contact
              </button>
            </div>

            {/* Safety Tips */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <span className="mr-2">💡</span>
                Safety Tips
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: "Verify the Location",
                    description: "Always check that the match location is verified and in a public area.",
                    icon: "📍"
                  },
                  {
                    title: "Check Host Ratings",
                    description: "Review the host's trust score and previous match history before joining.",
                    icon: "⭐"
                  },
                  {
                    title: "Share Your Plans",
                    description: "Let someone know where you're going and when you'll be back.",
                    icon: "💬"
                  },
                  {
                    title: "Trust Your Instincts",
                    description: "If something feels wrong, don't hesitate to leave or call for help.",
                    icon: "🧠"
                  },
                  {
                    title: "Meet in Public",
                    description: "For indoor matches, ensure the venue is a verified public location.",
                    icon: "🏢"
                  },
                  {
                    title: "Keep Phone Charged",
                    description: "Always have your phone charged and accessible during matches.",
                    icon: "🔋"
                  }
                ].map((tip, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                    <div className="text-3xl">{tip.icon}</div>
                    <div>
                      <h3 className="font-semibold mb-1">{tip.title}</h3>
                      <p className="text-sm text-gray-600">{tip.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">Your Safety Score</h3>
              <div className="text-center mb-4">
                <div className="text-5xl font-bold text-green-600 mb-2">95%</div>
                <div className="text-sm text-gray-600">Excellent Safety Rating</div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Verified Phone</span>
                  <span className="text-green-600 font-semibold">✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Emergency Contacts</span>
                  <span className="text-green-600 font-semibold">✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">GPS Enabled</span>
                  <span className={gpsSharing ? "text-green-600 font-semibold" : "text-gray-400"}>
                    {gpsSharing ? "✓" : "○"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ID Verification</span>
                  <span className="text-gray-400">○</span>
                </div>
              </div>
              <button className="w-full mt-4 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
                Complete Verification
              </button>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-lg mb-4">Safety Activity</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <div className="font-semibold">Location verified</div>
                    <div className="text-gray-500">2 hours ago</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <div className="font-semibold">GPS sharing enabled</div>
                    <div className="text-gray-500">1 day ago</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                  <div>
                    <div className="font-semibold">Emergency contact added</div>
                    <div className="text-gray-500">3 days ago</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Help & Support */}
            <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-6">
              <h3 className="font-bold text-lg mb-3">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Our safety team is available 24/7 to assist you.
              </p>
              <button className="w-full py-3 bg-white text-red-600 rounded-lg font-semibold hover:shadow-md transition-all mb-2">
                Contact Safety Team
              </button>
              <button className="w-full py-3 bg-white text-gray-700 rounded-lg font-semibold hover:shadow-md transition-all">
                Report an Issue
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
