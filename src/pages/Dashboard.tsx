
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin, TrendingUp, BarChart3, Download, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useIslamicDate } from '@/hooks/useIslamicDate';
import { usePrayerTimes } from '@/hooks/usePrayerTimes';

const Dashboard = () => {
  const navigate = useNavigate();
  const { islamicDate } = useIslamicDate();
  const { prayerTimes, isLoading } = usePrayerTimes();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth().toString());

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const salaahThemes = {
    fajr: { bg: 'bg-gradient-to-r from-[#3B4D3A] to-[#566E52]', text: 'text-white' },
    dhuhr: { bg: 'bg-gradient-to-r from-[#8C7C58] to-[#B2A377]', text: 'text-white' },
    asr: { bg: 'bg-gradient-to-r from-[#875F52] to-[#A77A6C]', text: 'text-white' },
    isha: { bg: 'bg-gradient-to-r from-[#4B4155] to-[#6A5C74]', text: 'text-white' }
  };

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getCurrentDayData = () => {
    if (!prayerTimes.lusaka) return null;
    const today = prayerTimes.lusaka;
    return {
      fajr: today.times[0],
      dhuhr: today.times[1],
      asr: today.times[2],
      isha: today.times[3]
    };
  };

  const getRegionStats = () => {
    const regions = Object.keys(prayerTimes);
    const stats = {
      totalRegions: regions.length,
      totalMasjids: regions.length, // Simplified for now
      dataCompleteness: 95 // Simulated percentage
    };
    return stats;
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-amber-400 mx-auto mb-4"></div>
          <p className="text-xl text-amber-400">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  const currentDayData = getCurrentDayData();
  const stats = getRegionStats();

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-900 to-slate-800 border-b border-amber-400/30 py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-4">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/')}
              className="text-amber-400 hover:text-amber-300 hover:bg-amber-400/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
            <Badge className="bg-amber-400 text-slate-900 font-semibold">
              BETA VERSION
            </Badge>
          </div>
          
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-2 text-white font-poppins">
              <Clock className="inline-block w-12 h-12 mr-4" />
              ZAMASJIDS Dashboard
            </h1>
            <p className="text-xl text-amber-400 mb-4 font-poppins">
              Beta Version - Salaah Time Data Insights
            </p>
          </div>

          {/* Smart Time Display Header */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10 backdrop-blur-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Calendar className="w-5 h-5 text-amber-400" />
                  <span className="text-amber-400 font-medium font-poppins">Today's Date</span>
                </div>
                <p className="text-white text-lg font-poppins">
                  {currentTime.toLocaleDateString('en-GB', { 
                    day: '2-digit', 
                    month: 'short', 
                    year: '2-digit' 
                  })}
                </p>
                <p className="text-amber-300 text-sm font-poppins">{islamicDate}</p>
              </div>
              
              <div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-amber-400" />
                  <span className="text-amber-400 font-medium font-poppins">Current Time</span>
                </div>
                <p className="text-white text-2xl font-poppins font-semibold">
                  {currentTime.toLocaleTimeString()}
                </p>
              </div>
              
              <div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <TrendingUp className="w-5 h-5 text-amber-400" />
                  <span className="text-amber-400 font-medium font-poppins">Last Updated</span>
                </div>
                <p className="text-white text-lg font-poppins">Today</p>
                <p className="text-amber-300 text-sm font-poppins">
                  {currentTime.toLocaleDateString('en-GB', { 
                    day: '2-digit', 
                    month: 'short', 
                    year: '2-digit' 
                  })}, {currentTime.toLocaleTimeString('en-GB', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Current Day Salaah Blocks */}
        {currentDayData && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-amber-400 mb-6 flex items-center gap-2">
              <Clock className="w-6 h-6" />
              Today's Salaah Times
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.entries(currentDayData).map(([prayer, time]) => (
                <Card key={prayer} className={`${salaahThemes[prayer as keyof typeof salaahThemes].bg} border-white/10`}>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-white capitalize text-lg">
                      {prayer}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-white text-2xl font-bold mb-2">{time}</p>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-white h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                    <p className="text-white/80 text-xs mt-2">Zambia Standard</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Filters Section */}
        <section className="mb-8">
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h3 className="text-lg font-semibold text-amber-300 mb-4 flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Search & Filter Tools
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-white/80 text-sm mb-2 block">Region Filter</label>
                <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select Region" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Regions</SelectItem>
                    {Object.keys(prayerTimes).map((region) => (
                      <SelectItem key={region} value={region} className="capitalize">
                        {region}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-white/80 text-sm mb-2 block">Month View</label>
                <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select Month" />
                  </SelectTrigger>
                  <SelectContent>
                    {months.map((month, index) => (
                      <SelectItem key={month} value={index.toString()}>
                        {month}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <label className="text-white/80 text-sm mb-2 block">Data Completeness</label>
                <div className="bg-white/10 rounded-lg p-3 border border-white/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white text-sm">Coverage</span>
                    <span className="text-amber-400 font-bold">{stats.dataCompleteness}%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ width: `${stats.dataCompleteness}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Overview */}
        <section className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-amber-400 flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Total Regions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-white">{stats.totalRegions}</p>
                <p className="text-white/60 text-sm">Active locations</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-amber-400 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Data Points
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold text-white">{stats.totalRegions * 4}</p>
                <p className="text-white/60 text-sm">Salaah times tracked</p>
              </CardContent>
            </Card>
            
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-amber-400 flex items-center gap-2">
                  <Download className="w-5 h-5" />
                  Export Options
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button size="sm" className="w-full bg-amber-400 text-slate-900 hover:bg-amber-500">
                    📄 Download PDF - Regions
                  </Button>
                  <Button size="sm" className="w-full bg-amber-400 text-slate-900 hover:bg-amber-500">
                    📄 Download PDF - Masjids
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Simple Charts Placeholder */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-amber-400 mb-6 flex items-center gap-2">
            <BarChart3 className="w-6 h-6" />
            Monthly View - {months[parseInt(selectedMonth)]}
          </h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-amber-300">Regional Prayer Time Averages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.keys(prayerTimes).slice(0, 5).map((region, index) => (
                    <div key={region} className="flex items-center justify-between">
                      <span className="text-white capitalize">{region}</span>
                      <div className="flex gap-2">
                        <div className="w-12 h-3 bg-green-600 rounded" title="Fajr"></div>
                        <div className="w-12 h-3 bg-yellow-600 rounded" title="Dhuhr"></div>
                        <div className="w-12 h-3 bg-orange-600 rounded" title="Asr"></div>
                        <div className="w-12 h-3 bg-purple-600 rounded" title="Isha"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-amber-300">Seasonal Trends Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 flex items-end justify-around space-x-2">
                  {['Fajr', 'Dhuhr', 'Asr', 'Isha'].map((prayer, index) => (
                    <div key={prayer} className="flex flex-col items-center">
                      <div 
                        className={`w-12 ${salaahThemes[prayer.toLowerCase() as keyof typeof salaahThemes].bg} rounded-t`}
                        style={{ height: `${(index + 1) * 30 + 40}px` }}
                      ></div>
                      <span className="text-white text-xs mt-2">{prayer}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
