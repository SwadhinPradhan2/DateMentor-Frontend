import React, { useState } from 'react';
import { ArrowLeft, Camera, Save } from 'lucide-react';

const datingGoals = [
  "Looking for serious relationship",
  "Casual dating",
  "Long-term commitment",
  "Just making friends first",
  "Exploring options",
  "Ready to settle down"
];

export default function Profile({ user, setCurrentPage, onProfileUpdate }) {
  const [formData, setFormData] = useState({
    name: user?.name || "",
    age: "",
    gender: "",
    dating_goal: "",
    preferences: ""
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch('http://127.0.0.1:8000/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, email: user.email })
      });

      const data = await res.json();
      if (res.ok) {
        alert("Profile updated successfully!");
        onProfileUpdate(data.user);
        setCurrentPage('chat');
      } else {
        alert(data.detail || "Failed to update");
      }
    } catch (err) {
      alert("Cannot connect to server");
    }
    setSaving(false);
  };

  return (
    <div className="min-h-screen bg-[#05030F] text-white">
      <div className="max-w-2xl mx-auto px-6 py-8">
        <button
          onClick={() => setCurrentPage('chat')}
          className="flex items-center gap-2 mb-8 text-white/60 hover:text-white"
        >
          <ArrowLeft size={20} /> Back to Chat
        </button>

        <h1 className="text-4xl font-display font-bold mb-2">Your Profile</h1>
        <p className="text-white/50 mb-10">Help your AI coach understand you better</p>

        <div className="glass-card p-8 rounded-3xl space-y-8">
          {/* Profile Picture */}
          <div className="flex flex-col items-center">
            <div className="w-28 h-28 rounded-full bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-5xl mb-4 relative">
              👤
              <div className="absolute bottom-0 right-0 w-9 h-9 bg-black rounded-full flex items-center justify-center border-4 border-[#05030F]">
                <Camera size={18} />
              </div>
            </div>
            <p className="text-white/40 text-sm">Profile picture coming soon</p>
          </div>

          {/* Form */}
          <div className="space-y-6">
            <div>
              <label className="block text-white/60 text-sm mb-2">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-purple-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-white/60 text-sm mb-2">Age</label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-purple-500"
                />
              </div>
              <div>
                <label className="block text-white/60 text-sm mb-2">Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-purple-500"
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Non-binary">Non-binary</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white/60 text-sm mb-2">Dating Goal</label>
              <select
                name="dating_goal"
                value={formData.dating_goal}
                onChange={handleChange}
                className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 focus:border-purple-500"
              >
                <option value="">Select your goal</option>
                {datingGoals.map(goal => (
                  <option key={goal} value={goal}>{goal}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-white/60 text-sm mb-2">What are you looking for?</label>
              <textarea
                name="preferences"
                value={formData.preferences}
                onChange={handleChange}
                placeholder="e.g., Meaningful connection, someone who loves deep conversations, adventure partner..."
                className="w-full p-4 rounded-3xl bg-white/5 border border-white/10 focus:border-purple-500 h-32 resize-y"
              />
            </div>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-cyan-400 font-semibold text-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            <Save size={20} />
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </div>
      </div>
    </div>
  );
}