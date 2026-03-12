import { useState, useEffect } from "react";

export default function App() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBloodGroup, setSelectedBloodGroup] = useState("All");
  const [citySearch, setCitySearch] = useState("");
  const [requestedIds, setRequestedIds] = useState([]);

/***USE EFFECT ***/
  const bloodGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        const mappedDonors = data.map((user, index) => ({
          id: user.id,
          name: user.name,
          city: user.address.city,
          bloodGroup: bloodGroups[index % bloodGroups.length],
          available: index % 3 !== 0,
        }));
        setDonors(mappedDonors);
        setLoading(false);
      });
  }, []);

/*** FILTER DONORS ***/
  const filteredDonors = donors
  .filter((donor) =>
    selectedBloodGroup === "All" ? true : donor.bloodGroup === selectedBloodGroup
  )
  .filter((donor) =>
    donor.city.toLowerCase().includes(citySearch.toLowerCase())
  );

const totalAvailable = filteredDonors.filter((donor) => donor.available).length
return (
  <div className="min-h-screen bg-gray-950 text-white px-6 py-10">

    {/* Hero Header */}
    <div className="relative text-center mb-12 px-4 py-12 rounded-2xl bg-gradient-to-br from-gray-900 via-gray-900 to-red-950 border border-red-900 shadow-xl max-w-4xl mx-auto overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_red,_transparent)]"></div>
      <p className="text-red-400 uppercase tracking-widest text-sm font-semibold mb-2">Save a Life Today</p>
      <h1 className="text-6xl font-extrabold text-red-500 drop-shadow-lg mb-3">🩸 Blood Donor Finder</h1>
      <p className="text-gray-400 text-lg mb-6">Connecting patients with donors — fast, easy, life-saving.</p>
      <div className="inline-flex items-center gap-2 bg-gray-800 border border-red-800 px-6 py-3 rounded-full shadow-inner">
        <span className="text-gray-400 text-sm">Total Available Donors</span>
        <span className="text-red-400 font-extrabold text-2xl">{totalAvailable}</span>
      </div>
    </div>

    {/* Filters */}
    <div className="flex flex-col sm:flex-row gap-4 mb-10 max-w-3xl mx-auto">
      <div className="flex-1 relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-red-400">🩸</span>
        <select
          value={selectedBloodGroup}
          onChange={(e) => setSelectedBloodGroup(e.target.value)}
          className="w-full bg-gray-900 text-white border border-gray-700 rounded-xl pl-9 pr-4 py-3 outline-none focus:border-red-500 transition-colors"
        >
          <option value="All">All Blood Groups</option>
          {bloodGroups.map((bg) => (
            <option key={bg} value={bg}>{bg}</option>
          ))}
        </select>
      </div>

      <div className="flex-[2] relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">📍</span>
        <input
          type="text"
          placeholder="Search by city..."
          value={citySearch}
          onChange={(e) => setCitySearch(e.target.value)}
          className="w-full bg-gray-900 text-white border border-gray-700 rounded-xl pl-9 pr-4 py-3 outline-none focus:border-red-500 transition-colors placeholder-gray-600"
        />
      </div>
    </div>

    {/* Loading */}
    {loading && (
      <div className="flex flex-col items-center justify-center mt-24 gap-4">
        <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-gray-400 text-lg">Finding donors near you...</p>
      </div>
    )}

    {/* No Donors Found */}
    {!loading && filteredDonors.length === 0 && (
      <div className="text-center mt-24">
        <p className="text-6xl mb-4">😔</p>
        <p className="text-gray-400 text-xl">No donors found for your search.</p>
        <p className="text-gray-600 text-sm mt-2">Try a different blood group or city.</p>
      </div>
    )}

    {/* Donor Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
      {filteredDonors.map((donor) => (
        <div
          key={donor.id}
          className={`relative rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl group
            ${donor.available
              ? "bg-gradient-to-br from-gray-900 to-gray-800 border-red-900 hover:shadow-red-950"
              : "bg-gray-900 border-gray-800 opacity-50"
            }`}
        >
          {/* Blood group badge */}
          <div className="absolute top-4 right-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
            {donor.bloodGroup}
          </div>

          {/* Avatar circle */}
          <div className="w-12 h-12 rounded-full bg-red-950 border-2 border-red-700 flex items-center justify-center text-xl mb-4">
            👤
          </div>

          <h3 className="text-xl font-bold text-white mb-3 pr-12">{donor.name}</h3>

          <div className="space-y-1 mb-4">
            <p className="text-gray-400 text-sm">
              📍 <span className="text-gray-200">{donor.city}</span>
            </p>
            <p className="text-gray-400 text-sm">
              Status:{" "}
              <span className={donor.available ? "text-green-400 font-semibold" : "text-red-400 font-semibold"}>
                {donor.available ? "✅ Available" : "❌ Unavailable"}
              </span>
            </p>
          </div>

          <button
            disabled={requestedIds.includes(donor.id)}
            onClick={() => setRequestedIds([...requestedIds, donor.id])}
            className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all duration-200
              ${requestedIds.includes(donor.id)
                ? "bg-gray-800 text-gray-500 cursor-default border border-gray-700"
                : "bg-red-600 hover:bg-red-500 text-white cursor-pointer shadow-lg shadow-red-900 hover:shadow-red-800 active:scale-95"
              }`}
          >
            {requestedIds.includes(donor.id) ? "Request Sent ✅" : "Request Help 🩸"}
          </button>
        </div>
      ))}
    </div>

  </div>
);
}