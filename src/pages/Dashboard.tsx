
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, Download, MapPin, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface PrayerTimeData {
  date: string;
  masjid: string;
  area: string;
  Fajr: string;
  Dhuhr: string;
  Asr: string;
  Esha: string;
}

interface DashboardStats {
  totalEntries: number;
  totalMasjids: number;
  totalAreas: number;
  dateRange: string;
  lastUpdated: string;
}

interface PrayerTimeStats {
  prayer: string;
  averageTime: string;
  earliestTime: string;
  latestTime: string;
  variations: number;
  color: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [lusakaData, setLusakaData] = useState<PrayerTimeData[]>([]);
  const [regionsData, setRegionsData] = useState<PrayerTimeData[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [prayerStats, setPrayerStats] = useState<PrayerTimeStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Prayer color themes
  const PRAYER_COLORS = {
    Fajr: '#3B82F6',
    Dhuhr: '#F59E0B', 
    Asr: '#F97316',
    Esha: '#8B5CF6'
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      console.log('📊 Loading dashboard data...');
      
      // Load Lusaka data
      const lusakaResponse = await fetch('/zmtLUSAKA25.json');
      const lusakaJson = await lusakaResponse.json();
      
      // Load Regions data  
      const regionsResponse = await fetch('/zmtREGIONS25.json');
      const regionsJson = await regionsResponse.json();

      console.log('📊 Lusaka data entries:', lusakaJson.length);
      console.log('📊 Regions data entries:', regionsJson.length);

      setLusakaData(lusakaJson);
      setRegionsData(regionsJson);

      // Calculate statistics
      calculateStats(lusakaJson, regionsJson);
      calculatePrayerStats(lusakaJson, regionsJson);
      
      setLoading(false);
      console.log('✅ Dashboard data loaded successfully');
    } catch (error) {
      console.error('❌ Error loading dashboard data:', error);
      setLoading(false);
    }
  };

  const calculateStats = (lusaka: PrayerTimeData[], regions: PrayerTimeData[]) => {
    const allData = [...lusaka, ...regions];
    const uniqueMasjids = new Set(allData.map(item => item.masjid)).size;
    const uniqueAreas = new Set(allData.map(item => item.area)).size;
    const dates = allData.map(item => item.date).sort();
    
    setStats({
      totalEntries: allData.length,
      totalMasjids: uniqueMasjids,
      totalAreas: uniqueAreas,
      dateRange: dates.length > 0 ? `${dates[0]} - ${dates[dates.length - 1]}` : 'N/A',
      lastUpdated: new Date().toLocaleString()
    });
  };

  const calculatePrayerStats = (lusaka: PrayerTimeData[], regions: PrayerTimeData[]) => {
    const allData = [...lusaka, ...regions];
    const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Esha'];
    
    const prayerStatsData = prayers.map(prayer => {
      const times = allData.map(item => item[prayer as keyof PrayerTimeData] as string)
        .filter(time => time && time !== 'N/A')
        .map(time => {
          const [hours, minutes] = time.split(':').map(Number);
          return hours * 60 + minutes; // Convert to minutes for calculation
        });

      if (times.length === 0) {
        return {
          prayer,
          averageTime: 'N/A',
          earliestTime: 'N/A',
          latestTime: 'N/A',
          variations: 0,
          color: PRAYER_COLORS[prayer as keyof typeof PRAYER_COLORS]
        };
      }

      const avgMinutes = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
      const minMinutes = Math.min(...times);
      const maxMinutes = Math.max(...times);

      const formatTime = (minutes: number) => {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
      };

      // Count unique times for variations
      const uniqueTimes = new Set(times).size;

      return {
        prayer,
        averageTime: formatTime(avgMinutes),
        earliestTime: formatTime(minMinutes),
        latestTime: formatTime(maxMinutes),
        variations: uniqueTimes,
        color: PRAYER_COLORS[prayer as keyof typeof PRAYER_COLORS]
      };
    });

    setPrayerStats(prayerStatsData);
  };

  const getIslamicDate = () => {
    // Simple Islamic date approximation (this would need a proper Islamic calendar library for accuracy)
    const islamicMonths = [
      'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 
      'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', 'Shaban',
      'Ramadan', 'Shawwal', 'Dhu al-Qadah', 'Dhu al-Hijjah'
    ];
    
    // This is a simplified calculation - in a real app, use a proper Islamic calendar library
    const gregorianDate = new Date();
    const islamicYear = 1446; // Approximate current Islamic year
    const islamicMonth = islamicMonths[gregorianDate.getMonth() % 12];
    const islamicDay = gregorianDate.getDate();
    
    return `${islamicDay} ${islamicMonth} ${islamicYear}`;
  };

  const downloadData = (format: 'json' | 'csv') => {
    const allData = [...lusakaData, ...regionsData];
    
    if (format === 'json') {
      const dataStr = JSON.stringify(allData, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'zambia-salaah-times-data.json';
      link.click();
      URL.revokeObjectURL(url);
    } else {
      // Convert to CSV
      if (allData.length === 0) return;
      
      const headers = Object.keys(allData[0]).join(',');
      const csvContent = [
        headers,
        ...allData.map(row => Object.values(row).join(','))
      ].join('\n');
      
      const dataBlob = new Blob([csvContent], { type: 'text/csv' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'zambia-salaah-times-data.csv';
      link.click();
      URL.revokeObjectURL(url);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-xl border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate('/')}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Button>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-primary">Salaah Times Dashboard</h1>
                <p className="text-sm text-muted-foreground">Comprehensive analytics for Zambia</p>
              </div>
            </div>
            <Badge variant="secondary" className="text-xs">
              Beta Version
            </Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Time & Date Header */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white/10 backdrop-blur-xl border border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Today's Date
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-bold">{currentTime.toLocaleDateString()}</p>
              <p className="text-sm text-muted-foreground">{currentTime.toLocaleDateString('en-US', { weekday: 'long' })}</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Islamic Date</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-bold">{getIslamicDate()}</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Current Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xl font-bold font-mono">{currentTime.toLocaleTimeString()}</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Last Updated</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium">{stats?.lastUpdated}</p>
            </CardContent>
          </Card>
        </div>

        {/* Statistics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-white/10 backdrop-blur-xl border border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Entries</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats?.totalEntries.toLocaleString()}</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Masjids</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats?.totalMasjids}</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Coverage Areas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold">{stats?.totalAreas}</p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-xl border border-white/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Date Range</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium">{stats?.dateRange}</p>
            </CardContent>
          </Card>
        </div>

        {/* Prayer Times Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {prayerStats.map((prayer) => (
            <Card key={prayer.prayer} className="bg-white/10 backdrop-blur-xl border border-white/20">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: prayer.color }}></div>
                  {prayer.prayer} Times
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-xs text-muted-foreground">Average Time</p>
                  <p className="text-lg font-bold font-mono">{prayer.averageTime}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <p className="text-muted-foreground">Earliest</p>
                    <p className="font-mono">{prayer.earliestTime}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Latest</p>
                    <p className="font-mono">{prayer.latestTime}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Time Variations</p>
                  <p className="text-sm font-semibold">{prayer.variations} different times</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Prayer Times Distribution Chart */}
        <Card className="bg-white/10 backdrop-blur-xl border border-white/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Prayer Times Variations
            </CardTitle>
            <CardDescription>
              Number of different prayer times across all locations
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                variations: {
                  label: "Time Variations",
                  color: "hsl(var(--chart-1))",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={prayerStats}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="prayer" />
                  <YAxis />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="variations" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* Download Section */}
        <Card className="bg-white/10 backdrop-blur-xl border border-white/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Download className="w-5 h-5" />
              Download Data
            </CardTitle>
            <CardDescription>
              Export the complete dataset for external analysis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => downloadData('json')}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download JSON
              </Button>
              <Button 
                onClick={() => downloadData('csv')}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download CSV
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
