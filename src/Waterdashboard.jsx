import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Droplets, TrendingDown, TrendingUp, Home, Users, Award, Car, Waves, Bath, Coffee } from 'lucide-react';

const WaterDashboard = () => {
  // Simulated tenant data - in a real app this would come from authentication
  const [tenantData] = useState({
    name: "Anna Svensson",
    apartment: "Andersbergsringen 119, Apartment 1403",
    floor: 14,
    building: "Andersbergsringen 119",
    dailyConsumption: 185, // liters per day
    monthlyConsumption: 5550, // liters per month
    weeklyData: [
      { day: 'Mon', liters: 170 },
      { day: 'Tue', liters: 195 },
      { day: 'Wed', liters: 180 },
      { day: 'Thu', liters: 190 },
      { day: 'Fri', liters: 200 },
      { day: 'Sat', liters: 175 },
      { day: 'Sun', liters: 185 }
    ],
    categoryBreakdown: [
      { name: 'Shower', value: 40, color: '#3b82f6' },
      { name: 'Toilet', value: 30, color: '#8b5cf6' },
      { name: 'Laundry', value: 15, color: '#06b6d4' },
      { name: 'Dishes', value: 10, color: '#10b981' },
      { name: 'Other', value: 5, color: '#f59e0b' }
    ]
  });

  const [buildingData] = useState({
    buildingAverage: 210,
    floorAverage: 195,
    bestFloor: 8,
    bestFloorAverage: 165
  });

  // Calculate comparisons
  const buildingComparison = ((tenantData.dailyConsumption / buildingData.buildingAverage) * 100 - 100).toFixed(1);
  const floorComparison = ((tenantData.dailyConsumption / buildingData.floorAverage) * 100 - 100).toFixed(1);

  // Fun comparisons
  const carsWashed = (tenantData.dailyConsumption / 150).toFixed(1);
  const coffees = (tenantData.dailyConsumption / 0.2).toFixed(0);
  const showerMinutes = (tenantData.dailyConsumption / 12).toFixed(1);
  const bottlesSaved = (tenantData.dailyConsumption / 0.5).toFixed(0);

  // Monthly trend data
  const monthlyTrend = [
    { month: 'Jan', consumption: 5200 },
    { month: 'Feb', consumption: 5100 },
    { month: 'Mar', consumption: 5400 },
    { month: 'Apr', consumption: 5600 },
    { month: 'May', consumption: 5550 },
    { month: 'Jun', consumption: 5550 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Water Consumption</h1>
              <p className="text-blue-100">{tenantData.name}</p>
              <p className="text-sm text-blue-200">{tenantData.apartment}</p>
            </div>
            <Droplets className="w-16 h-16 opacity-80" />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Today's Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Your Consumption */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Your Consumption</h3>
              <Home className="w-6 h-6 text-blue-500" />
            </div>
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {tenantData.dailyConsumption}L
            </div>
            <p className="text-sm text-gray-500">per day (average)</p>
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-gray-600">
                {tenantData.monthlyConsumption}L this month
              </p>
            </div>
          </div>

          {/* Building Average */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Building Average</h3>
              <Users className="w-6 h-6 text-purple-500" />
            </div>
            <div className="text-4xl font-bold text-purple-600 mb-2">
              {buildingData.buildingAverage}L
            </div>
            <p className="text-sm text-gray-500">per apartment/day</p>
            <div className="mt-4 pt-4 border-t flex items-center">
              {buildingComparison < 0 ? (
                <TrendingDown className="w-5 h-5 text-green-500 mr-2" />
              ) : (
                <TrendingUp className="w-5 h-5 text-orange-500 mr-2" />
              )}
              <p className="text-sm text-gray-600">
                You use {Math.abs(buildingComparison)}% {buildingComparison < 0 ? 'less' : 'more'}
              </p>
            </div>
          </div>

          {/* Floor Average */}
          <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-cyan-500">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-700">Floor {tenantData.floor}</h3>
              <Award className="w-6 h-6 text-cyan-500" />
            </div>
            <div className="text-4xl font-bold text-cyan-600 mb-2">
              {buildingData.floorAverage}L
            </div>
            <p className="text-sm text-gray-500">average on your floor</p>
            <div className="mt-4 pt-4 border-t flex items-center">
              {floorComparison < 0 ? (
                <TrendingDown className="w-5 h-5 text-green-500 mr-2" />
              ) : (
                <TrendingUp className="w-5 h-5 text-orange-500 mr-2" />
              )}
              <p className="text-sm text-gray-600">
                You use {Math.abs(floorComparison)}% {floorComparison < 0 ? 'less' : 'more'}
              </p>
            </div>
          </div>
        </div>

        {/* Fun Facts Section */}
        <div className="bg-gradient-to-r from-teal-500 to-cyan-500 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-2xl font-bold mb-4 flex items-center">
            <Waves className="w-8 h-8 mr-3" />
            Did you know...
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
              <Car className="w-8 h-8 mb-2" />
              <p className="text-3xl font-bold mb-1">{carsWashed}</p>
              <p className="text-sm">cars could be washed with your daily water</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
              <Bath className="w-8 h-8 mb-2" />
              <p className="text-3xl font-bold mb-1">{showerMinutes}</p>
              <p className="text-sm">minutes of showering (12L/min)</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
              <Coffee className="w-8 h-8 mb-2" />
              <p className="text-3xl font-bold mb-1">{coffees}</p>
              <p className="text-sm">cups of coffee could be brewed</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
              <Droplets className="w-8 h-8 mb-2" />
              <p className="text-3xl font-bold mb-1">{bottlesSaved}</p>
              <p className="text-sm">plastic bottles (0.5L) saved from tap water</p>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Consumption */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Weekly Consumption</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={tenantData.weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="liters" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Consumption Breakdown */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Usage by Activity</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={tenantData.categoryBreakdown}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {tenantData.categoryBreakdown.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Trend */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Monthly Trend (2025)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="consumption" stroke="#06b6d4" strokeWidth={3} name="Consumption (L)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Tips Section */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">💡 Tips to Save Water</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Shorter Showers</h4>
              <p className="text-sm text-gray-600">Reduce shower time by 2 minutes and save 24L per shower!</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-800 mb-2">Fix Leaks</h4>
              <p className="text-sm text-gray-600">A dripping tap can waste 20L per day. Report issues immediately!</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-800 mb-2">Full Loads</h4>
              <p className="text-sm text-gray-600">Always run washing machines and dishwashers when they're full.</p>
            </div>
          </div>
        </div>

        {/* Best Performers */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl shadow-lg p-6 text-white">
          <h3 className="text-xl font-bold mb-4">🏆 Building Champions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-lg font-semibold mb-2">Most Efficient Floor</p>
              <p className="text-3xl font-bold">Floor {buildingData.bestFloor}</p>
              <p className="text-sm mt-2">{buildingData.bestFloorAverage}L per apartment/day</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-lg font-semibold mb-2">Your Status</p>
              <p className="text-3xl font-bold">Great job! 🌟</p>
              <p className="text-sm mt-2">You're {buildingComparison < 0 ? 'below' : 'above'} the building average</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterDashboard;