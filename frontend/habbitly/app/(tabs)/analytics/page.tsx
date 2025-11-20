"use client";

import * as React from "react";
import { useState, useEffect, useMemo } from "react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
const SHORT_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const SCHEDULE_STORAGE_KEY = "weekly-schedule";

type Scheduled = {
  id: string;
  activityId: string;
  day: string;
  startTime: string;
  endTime: string;
  completed?: boolean;
};

type DayAssignment = {
  [key: string]: number;
};

type TruthTableRow = {
  [key: string]: number;
  result: number;
};

type Rule = {
  rule: string;
  proposition_map: {
    [key: string]: string;
  };
  truth_table: TruthTableRow[];
  day_assignment: DayAssignment;
  satisfied: boolean;
};

type ApiResponse = {
  [day: string]: Rule[];
};

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [truthTableData, setTruthTableData] = useState<ApiResponse | null>(null);
  const [schedule, setSchedule] = useState<Scheduled[]>([]);

  const fetchData = async () => {
    setLoading(true);
    setError(null);

    try {
      const stored = localStorage.getItem(SCHEDULE_STORAGE_KEY);
      if (!stored) {
        setError("No weekly schedule found. Please add activities to your week first.");
        setLoading(false);
        return;
      }

      const scheduleData: Scheduled[] = JSON.parse(stored);
      setSchedule(scheduleData);

      const entries = scheduleData.map(item => ({
        id: item.id,
        activityId: item.activityId,
        day: item.day,
        startTime: item.startTime,
        endTime: item.endTime,
        completed: item.completed || false
      }));

      const response = await fetch("http://127.0.0.1:8000/api/display_truth_table/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ entries }),
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data: ApiResponse = await response.json();
      setTruthTableData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const analytics = useMemo(() => {
    if (!truthTableData || !schedule.length) return null;

    const completedCount = schedule.filter(s => s.completed).length;
    const totalActivities = schedule.length;
    const completionRate = totalActivities > 0 ? (completedCount / totalActivities) * 100 : 0;

    const dailyStats = SHORT_DAYS.map(day => {
      const dayActivities = schedule.filter(s => s.day === day);
      const completed = dayActivities.filter(s => s.completed).length;
      const total = dayActivities.length;
      return {
        day,
        completed,
        total,
        rate: total > 0 ? (completed / total) * 100 : 0
      };
    });

    const rulesSatisfaction = WEEKDAYS.map(day => {
      const dayRules = truthTableData[day] || [];
      const satisfied = dayRules.filter(r => r.satisfied).length;
      const total = dayRules.length;
      return {
        day,
        satisfied,
        total,
        rate: total > 0 ? (satisfied / total) * 100 : 0
      };
    });

    const totalRules = Object.values(truthTableData).flat().length;
    const satisfiedRules = Object.values(truthTableData).flat().filter(r => r.satisfied).length;
    const rulesSatisfactionRate = totalRules > 0 ? (satisfiedRules / totalRules) * 100 : 0;

    const timeByDay = SHORT_DAYS.map(day => {
      const dayActivities = schedule.filter(s => s.day === day);
      const totalMinutes = dayActivities.reduce((sum, activity) => {
        const [startHour, startMin] = activity.startTime.split(':').map(Number);
        const [endHour, endMin] = activity.endTime.split(':').map(Number);
        const minutes = (endHour * 60 + endMin) - (startHour * 60 + startMin);
        return sum + minutes;
      }, 0);
      return {
        day,
        hours: totalMinutes / 60
      };
    });

    const activityCounts: { [key: string]: number } = {};
    schedule.forEach(s => {
      activityCounts[s.activityId] = (activityCounts[s.activityId] || 0) + 1;
    });
    const topActivities = Object.entries(activityCounts)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);

    const bestDay = dailyStats.reduce((best, current) => 
      current.rate > best.rate ? current : best, dailyStats[0]);
    const worstDay = dailyStats.reduce((worst, current) => 
      current.rate < worst.rate ? current : worst, dailyStats[0]);

    const hourlyDistribution = Array.from({ length: 24 }, (_, hour) => {
      const count = schedule.filter(s => {
        const startHour = parseInt(s.startTime.split(':')[0]);
        return startHour === hour;
      }).length;
      return { hour, count };
    });

    const completionTrend = dailyStats.map((stat) => ({
      day: stat.day,
      current: stat.rate,
      target: 80,
    }));

    const durationAnalysis = schedule.map(s => {
      const [startHour, startMin] = s.startTime.split(':').map(Number);
      const [endHour, endMin] = s.endTime.split(':').map(Number);
      const minutes = (endHour * 60 + endMin) - (startHour * 60 + startMin);
      return { activityId: s.activityId, duration: minutes / 60, completed: s.completed };
    });

    const avgDuration = durationAnalysis.reduce((sum, a) => sum + a.duration, 0) / durationAnalysis.length;
    
    const categories: { [key: string]: number } = {};
    schedule.forEach(s => {
      const id = s.activityId.toLowerCase();
      let category = 'Other';
      if (id.includes('workout') || id.includes('yoga') || id.includes('exercise') || id.includes('fitness') || id.includes('steps')) category = 'Fitness';
      else if (id.includes('meditation') || id.includes('breath') || id.includes('mindful')) category = 'Mindfulness';
      else if (id.includes('work') || id.includes('task') || id.includes('meeting') || id.includes('focus')) category = 'Work';
      else if (id.includes('read') || id.includes('learn') || id.includes('study') || id.includes('course')) category = 'Learning';
      else if (id.includes('family') || id.includes('friend') || id.includes('social') || id.includes('talk')) category = 'Social';
      else if (id.includes('meal') || id.includes('water') || id.includes('vitamin') || id.includes('health')) category = 'Health';
      else if (id.includes('creative') || id.includes('draw') || id.includes('music') || id.includes('art')) category = 'Creative';
      
      categories[category] = (categories[category] || 0) + 1;
    });

    const categoryData = Object.entries(categories)
      .map(([name, count]) => ({ name, count, percentage: (count / totalActivities) * 100 }))
      .sort((a, b) => b.count - a.count);

    const timeSlots = {
      'Morning (6-12)': 0,
      'Afternoon (12-17)': 0,
      'Evening (17-21)': 0,
      'Night (21-6)': 0,
    };

    schedule.forEach(s => {
      const hour = parseInt(s.startTime.split(':')[0]);
      if (hour >= 6 && hour < 12) timeSlots['Morning (6-12)']++;
      else if (hour >= 12 && hour < 17) timeSlots['Afternoon (12-17)']++;
      else if (hour >= 17 && hour < 21) timeSlots['Evening (17-21)']++;
      else timeSlots['Night (21-6)']++;
    });

    const velocityData = dailyStats.map(stat => ({
      day: stat.day,
      velocity: stat.completed,
      target: Math.ceil(stat.total * 0.8)
    }));

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    
    dailyStats.forEach(stat => {
      if (stat.completed > 0) {
        tempStreak++;
        longestStreak = Math.max(longestStreak, tempStreak);
      } else {
        tempStreak = 0;
      }
    });
    currentStreak = tempStreak;

    return {
      completionRate,
      completedCount,
      totalActivities,
      dailyStats,
      rulesSatisfaction,
      rulesSatisfactionRate,
      satisfiedRules,
      totalRules,
      timeByDay,
      topActivities,
      bestDay,
      worstDay,
      hourlyDistribution,
      completionTrend,
      avgDuration,
      categoryData,
      timeSlots,
      velocityData,
      currentStreak,
      longestStreak
    };
  }, [truthTableData, schedule]);

  if (loading && !analytics) {
    return (
      <div className="min-h-screen max-h-screen overflow-y-auto bg-slate-50 p-6 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-slate-50 p-6">
      <div className="mx-auto max-w-[1400px] pb-8">
        <header className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-slate-900">Analytics Dashboard</h1>
              <p className="mt-1 text-sm text-slate-500">
                Insights and visualizations of your weekly schedule and CT rules
              </p>
            </div>
            <Button onClick={fetchData} disabled={loading}>
              {loading ? "Loading..." : "🔄 Refresh"}
            </Button>
          </div>
        </header>

        {error && (
          <div className="mb-6 rounded-lg border border-rose-200 bg-rose-50 p-4">
            <p className="text-sm text-rose-800">{error}</p>
          </div>
        )}

        {analytics && (
          <div className="space-y-6">
            {/* Key Metrics Row 1 */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Completion Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">
                    {analytics.completionRate.toFixed(1)}%
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {analytics.completedCount} of {analytics.totalActivities} activities
                  </p>
                  <div className="mt-3 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500 transition-all"
                      style={{ width: `${analytics.completionRate}%` }}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Rules Satisfied</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">
                    {analytics.rulesSatisfactionRate.toFixed(1)}%
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {analytics.satisfiedRules} of {analytics.totalRules} rules
                  </p>
                  <div className="mt-3 h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 transition-all"
                      style={{ width: `${analytics.rulesSatisfactionRate}%` }}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Best Day</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">
                    {analytics.bestDay.day}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {analytics.bestDay.rate.toFixed(1)}% completion
                  </p>
                  <p className="text-xs text-slate-600 mt-2">
                    {analytics.bestDay.completed}/{analytics.bestDay.total} completed
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Current Streak</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">
                    {analytics.currentStreak} 🔥
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Longest: {analytics.longestStreak} days
                  </p>
                  <p className="text-xs text-slate-600 mt-2">
                    Keep it going!
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Key Metrics Row 2 */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Avg Activity Duration</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">
                    {analytics.avgDuration.toFixed(1)}h
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Per activity
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Total Activities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-slate-900">
                    {analytics.totalActivities}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    This week
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Needs Focus</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-orange-600">
                    {analytics.worstDay.day}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {analytics.worstDay.rate.toFixed(1)}% completion
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-slate-600">Top Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-purple-600">
                    {analytics.categoryData[0]?.name || 'N/A'}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {analytics.categoryData[0]?.count || 0} activities
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Daily Completion Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Daily Completion Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.dailyStats.map((stat) => (
                    <div key={stat.day}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-slate-700">{stat.day}</span>
                        <span className="text-sm text-slate-600">
                          {stat.completed}/{stat.total} ({stat.rate.toFixed(0)}%)
                        </span>
                      </div>
                      <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all"
                          style={{ width: `${stat.rate}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Hourly Distribution */}
            <Card>
              <CardHeader>
                <CardTitle>Hourly Activity Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between h-40 gap-1">
                  {analytics.hourlyDistribution
                    .filter(h => h.count > 0)
                    .map((stat) => {
                      const maxCount = Math.max(...analytics.hourlyDistribution.map(h => h.count));
                      const height = maxCount > 0 ? (stat.count / maxCount) * 100 : 0;
                      return (
                        <div key={stat.hour} className="flex flex-col items-center flex-1 group">
                          <div className="relative w-full">
                            <div
                              className="w-full bg-gradient-to-t from-cyan-500 to-cyan-300 rounded-t transition-all hover:from-cyan-600 hover:to-cyan-400 cursor-pointer"
                              style={{ height: `${height * 1.4}px` }}
                              title={`${stat.hour}:00 - ${stat.count} activities`}
                            />
                          </div>
                          <span className="text-xs text-slate-600 mt-1">{stat.hour}h</span>
                        </div>
                      );
                    })}
                </div>
                <p className="text-xs text-slate-500 mt-4 text-center">
                  Peak activity hours throughout the day
                </p>
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Rules Satisfaction by Day */}
              <Card>
                <CardHeader>
                  <CardTitle>CT Rules Satisfaction by Day</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analytics.rulesSatisfaction.map((stat) => (
                      <div key={stat.day}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-slate-700">
                            {stat.day.slice(0, 3)}
                          </span>
                          <span className="text-sm text-slate-600">
                            {stat.satisfied}/{stat.total} ({stat.rate.toFixed(0)}%)
                          </span>
                        </div>
                        <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-blue-400 to-blue-600 transition-all"
                            style={{ width: `${stat.rate}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Time Allocation */}
              <Card>
                <CardHeader>
                  <CardTitle>Time Allocation by Day</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analytics.timeByDay.map((stat) => {
                      const maxHours = Math.max(...analytics.timeByDay.map(d => d.hours));
                      const percentage = (stat.hours / maxHours) * 100;
                      return (
                        <div key={stat.day}>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-slate-700">{stat.day}</span>
                            <span className="text-sm text-slate-600">
                              {stat.hours.toFixed(1)} hours
                            </span>
                          </div>
                          <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-purple-400 to-purple-600 transition-all"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Category Distribution */}
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Activity Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center mb-4">
                    <div className="relative w-48 h-48">
                      {analytics.categoryData.map((cat, idx) => {
                        const colors = [
                          'rgb(59, 130, 246)',
                          'rgb(139, 92, 246)',
                          'rgb(236, 72, 153)',
                          'rgb(34, 197, 94)',
                          'rgb(251, 146, 60)',
                          'rgb(234, 179, 8)',
                          'rgb(168, 85, 247)',
                        ];
                        const total = analytics.categoryData.reduce((sum, c) => sum + c.count, 0);
                        const startAngle = analytics.categoryData
                          .slice(0, idx)
                          .reduce((sum, c) => sum + (c.count / total) * 360, 0);
                        const angle = (cat.count / total) * 360;
                        
                        return (
                          <div
                            key={cat.name}
                            className="absolute inset-0 rounded-full transition-transform hover:scale-105"
                            style={{
                              background: `conic-gradient(from ${startAngle}deg, ${colors[idx % colors.length]} 0deg ${angle}deg, transparent ${angle}deg)`,
                              clipPath: 'circle(50%)'
                            }}
                          />
                        );
                      })}
                      <div className="absolute inset-8 bg-white rounded-full flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-slate-900">{analytics.totalActivities}</div>
                          <div className="text-xs text-slate-500">Total</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {analytics.categoryData.map((cat, idx) => {
                      const colors = ['bg-blue-500', 'bg-purple-500', 'bg-pink-500', 'bg-green-500', 'bg-orange-500', 'bg-yellow-500', 'bg-violet-500'];
                      return (
                        <div key={cat.name} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded ${colors[idx % colors.length]}`} />
                            <span className="text-slate-700">{cat.name}</span>
                          </div>
                          <span className="text-slate-600 font-medium">
                            {cat.count} ({cat.percentage.toFixed(1)}%)
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Time Slot Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Time Slot Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {Object.entries(analytics.timeSlots).map(([slot, count]) => {
                      const total = Object.values(analytics.timeSlots).reduce((a, b) => a + b, 0);
                      const percentage = total > 0 ? (count / total) * 100 : 0;
                      const colors = {
                        'Morning (6-12)': 'from-yellow-400 to-yellow-600',
                        'Afternoon (12-17)': 'from-orange-400 to-orange-600',
                        'Evening (17-21)': 'from-indigo-400 to-indigo-600',
                        'Night (21-6)': 'from-slate-400 to-slate-600'
                      };
                      
                      return (
                        <div key={slot}>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-slate-700">{slot}</span>
                            <span className="text-sm text-slate-600">
                              {count} ({percentage.toFixed(1)}%)
                            </span>
                          </div>
                          <div className="h-4 bg-slate-200 rounded-full overflow-hidden">
                            <div 
                              className={`h-full bg-gradient-to-r ${colors[slot as keyof typeof colors]} transition-all`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-6 p-3 bg-slate-50 rounded-lg">
                    <p className="text-xs text-slate-600 text-center">
                      {Object.entries(analytics.timeSlots).reduce((max, [slot, count]) => 
                        count > max.count ? { slot, count } : max, { slot: '', count: 0 }
                      ).slot} has the most activities scheduled
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Top Activities */}
            <Card>
              <CardHeader>
                <CardTitle>Most Scheduled Activities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics.topActivities.map(([activityId, count], index) => {
                    const maxCount = analytics.topActivities[0][1];
                    const percentage = (count / maxCount) * 100;
                    return (
                      <div key={activityId} className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-sm font-semibold text-slate-700">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-sm font-medium text-slate-700">
                              {activityId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                            </span>
                            <span className="text-sm text-slate-600">{count}x</span>
                          </div>
                          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-indigo-400 to-indigo-600 transition-all"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Completion Trend vs Target */}
            <Card>
              <CardHeader>
                <CardTitle>Completion Rate vs Target (80%)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics.completionTrend.map((data) => (
                    <div key={data.day} className="space-y-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-700">{data.day}</span>
                        <span className="text-slate-600">
                          {data.current.toFixed(1)}% {data.current >= data.target ? '✅' : '⚠️'}
                        </span>
                      </div>
                      <div className="relative h-6 bg-slate-200 rounded-full overflow-hidden">
                        <div 
                          className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
                          style={{ left: `${data.target}%` }}
                        />
                        <div 
                          className={`h-full transition-all ${
                            data.current >= data.target 
                              ? 'bg-gradient-to-r from-green-400 to-green-600' 
                              : 'bg-gradient-to-r from-yellow-400 to-orange-500'
                          }`}
                          style={{ width: `${Math.min(data.current, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center gap-4 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span>Above Target</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-orange-500 rounded"></div>
                    <span>Below Target</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-0.5 h-4 bg-red-500"></div>
                    <span>Target (80%)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Completion Velocity */}
            <Card>
              <CardHeader>
                <CardTitle>Daily Completion Velocity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics.velocityData.map((data) => (
                    <div key={data.day} className="flex items-center gap-3">
                      <span className="text-sm font-medium text-slate-700 w-12">{data.day}</span>
                      <div className="flex-1 flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: data.velocity }).map((_, idx) => (
                            <div key={idx} className="w-6 h-6 bg-green-500 rounded-sm" title="Completed" />
                          ))}
                          {Array.from({ length: Math.max(0, data.target - data.velocity) }).map((_, idx) => (
                            <div key={idx} className="w-6 h-6 bg-slate-200 rounded-sm" title="Target remaining" />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-slate-600 w-16 text-right">
                        {data.velocity}/{data.target}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-500 mt-4 text-center">
                  Green blocks = completed activities | Gray blocks = target remaining
                </p>
              </CardContent>
            </Card>

            {/* Weekly Overview Grid */}
            <Card>
              <CardHeader>
                <CardTitle>Weekly Activity Heatmap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {SHORT_DAYS.map(day => {
                    const dayActivities = schedule.filter(s => s.day === day);
                    const completed = dayActivities.filter(s => s.completed).length;
                    const total = dayActivities.length;
                    
                    return (
                      <div key={day} className="flex items-center gap-2">
                        <span className="text-sm font-medium text-slate-700 w-12">{day}</span>
                        <div className="flex-1 grid grid-cols-10 gap-1">
                          {dayActivities.map((activity) => (
                            <div
                              key={activity.id}
                              className="h-8 rounded transition-all hover:scale-110 cursor-pointer"
                              style={{
                                backgroundColor: activity.completed 
                                  ? 'rgb(34, 197, 94)' 
                                  : 'rgb(226, 232, 240)'
                              }}
                              title={`${activity.activityId}: ${activity.startTime}-${activity.endTime} ${activity.completed ? '✅' : '❌'}`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-slate-500 w-16 text-right">
                          {completed}/{total}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center gap-4 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span>Completed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-slate-300 rounded"></div>
                    <span>Pending</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Insights */}
            <Card>
              <CardHeader>
                <CardTitle>Key Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analytics.completionRate >= 80 && (
                    <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <span className="text-xl">🎉</span>
                      <div>
                        <p className="text-sm font-medium text-green-900">Excellent Progress!</p>
                        <p className="text-xs text-green-700">You're maintaining an {analytics.completionRate.toFixed(0)}% completion rate.</p>
                      </div>
                    </div>
                  )}
                  
                  {analytics.completionRate < 50 && (
                    <div className="flex items-start gap-3 p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <span className="text-xl">💪</span>
                      <div>
                        <p className="text-sm font-medium text-orange-900">Room for Improvement</p>
                        <p className="text-xs text-orange-700">Your completion rate is {analytics.completionRate.toFixed(0)}%. Consider reducing activities or setting more realistic goals.</p>
                      </div>
                    </div>
                  )}

                  {analytics.rulesSatisfactionRate >= 75 && (
                    <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                      <span className="text-xl">🧠</span>
                      <div>
                        <p className="text-sm font-medium text-blue-900">Great Rule Compliance</p>
                        <p className="text-xs text-blue-700">You're satisfying {analytics.rulesSatisfactionRate.toFixed(0)}% of your CT rules.</p>
                      </div>
                    </div>
                  )}

                  {analytics.worstDay.rate < 30 && (
                    <div className="flex items-start gap-3 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                      <span className="text-xl">🎯</span>
                      <div>
                        <p className="text-sm font-medium text-purple-900">Focus Day: {analytics.worstDay.day}</p>
                        <p className="text-xs text-purple-700">This day needs attention with only {analytics.worstDay.rate.toFixed(0)}% completion.</p>
                      </div>
                    </div>
                  )}

                  {analytics.currentStreak >= 5 && (
                    <div className="flex items-start gap-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                      <span className="text-xl">🔥</span>
                      <div>
                        <p className="text-sm font-medium text-amber-900">Amazing Streak!</p>
                        <p className="text-xs text-amber-700">You've maintained a {analytics.currentStreak}-day streak. Keep up the momentum!</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}