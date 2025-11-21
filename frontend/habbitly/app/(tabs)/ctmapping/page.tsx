"use client";

import * as React from "react";
import { useState, useEffect } from "react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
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

export default function CTMappingPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [truthTableData, setTruthTableData] = useState<ApiResponse | null>(null);
  const [selectedDay, setSelectedDay] = useState<string>("Monday");

  // New state for add-proposition UI
  const [showAddForm, setShowAddForm] = useState(false);
  const [newRuleText, setNewRuleText] = useState("");
  const [newPropKey, setNewPropKey] = useState("");
  const [newPropValue, setNewPropValue] = useState("");

  const fetchTruthTable = async () => {
    setLoading(true);
    setError(null);

    try {
      // Load schedule from localStorage
      const stored = localStorage.getItem(SCHEDULE_STORAGE_KEY);
      if (!stored) {
        setError("No weekly schedule found. Please add activities to your week first.");
        setLoading(false);
        return;
      }

      const schedule: Scheduled[] = JSON.parse(stored);
      
      // Transform the schedule to match API expectations
      const entries = schedule.map(item => ({
        id: item.id,
        activityId: item.activityId,
        day: item.day,
        startTime: item.startTime,
        endTime: item.endTime,
        completed: item.completed || false
      }));

      // Call the API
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
      setError(err instanceof Error ? err.message : "Failed to fetch truth table data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTruthTable();
  }, []);

  // Helper to add a simple proposition locally for the currently selected day
  const handleAddProposition = async () => {
    // Basic validation
    if (!newPropKey.trim() || !newPropValue.trim()) {
      setError("Please provide both proposition key and value.");
      return;
    }

    // Build a minimal Rule. This is a client-side convenience add — server persistence
    // would require a backend endpoint. The truth table here has two rows for the
    // single proposition: when it's 0 -> result 0, when it's 1 -> result 1.
    const propKey = newPropKey.trim();
    const propValue = newPropValue.trim();

    const newRule: Rule = {
      rule: newRuleText || `${propKey} -> ${propValue}`,
      proposition_map: {
        [propKey]: propValue,
      },
      truth_table: [
        { [propKey]: 0, result: 0 } as TruthTableRow,
        { [propKey]: 1, result: 1 } as TruthTableRow,
      ],
      day_assignment: {
        [propKey]: 0,
      },
      satisfied: false,
    };

    setTruthTableData(prev => {
      const copy = prev ? { ...prev } : {};
      if (!copy[selectedDay]) copy[selectedDay] = [];
      copy[selectedDay] = [newRule, ...copy[selectedDay]];
      return copy;
    });

    // Clear and close form
    setNewRuleText("");
    setNewPropKey("");
    setNewPropValue("");
    setShowAddForm(false);

    // NOTE: If you have a backend endpoint to persist this new proposition/rule,
    // you can POST `newRule` to it here. For now we keep it client-side only.
  };

  const renderTruthTable = (rule: Rule) => {
    const columns = Object.keys(rule.truth_table[0]).filter(k => k !== "result");
    
    return (
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-slate-100">
              {columns.map((col, idx) => (
                <th key={idx} className="border border-slate-300 px-3 py-2 text-left font-medium">
                  {col}
                </th>
              ))}
              <th className="border border-slate-300 px-3 py-2 text-left font-medium bg-blue-50">
                Result
              </th>
            </tr>
          </thead>
          <tbody>
            {rule.truth_table.map((row, idx) => {
              const isCurrentAssignment = columns.every(
                col => row[col] === rule.day_assignment[col]
              );
              
              return (
                <tr 
                  key={idx} 
                  className={isCurrentAssignment ? "bg-yellow-50" : ""}
                >
                  {columns.map((col, colIdx) => (
                    <td 
                      key={colIdx} 
                      className="border border-slate-300 px-3 py-2 text-center"
                    >
                      {row[col] === 1 ? "✔️" : "❌"}
                    </td>
                  ))}
                  <td className="border border-slate-300 px-3 py-2 text-center bg-blue-50 font-medium">
                    {row.result === 1 ? "✔️" : "❌"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  };

  const renderRule = (rule: Rule, index: number) => {
    return (
      <Card key={index} className="mb-4">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-base font-mono text-slate-700">
                {rule.rule}
              </CardTitle>
            </div>
            <Badge variant={rule.satisfied ? "default" : "destructive"}>
              {rule.satisfied ? "Satisfied ✅" : "Not Satisfied ❌"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Proposition Mapping */}
          <div>
            <h4 className="text-xs font-semibold text-slate-600 mb-2 uppercase">Proposition Mapping</h4>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(rule.proposition_map).map(([key, value]) => (
                <div key={key} className="text-xs bg-slate-50 rounded p-2">
                  <span className="font-mono text-blue-600">{key}</span>
                  <span className="text-slate-400 mx-1">→</span>
                  <span className="text-slate-700">{value.replace("category-", "")}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Current Day Assignment */}
          <div>
            <h4 className="text-xs font-semibold text-slate-600 mb-2 uppercase">Current Day Status</h4>
            <div className="flex flex-wrap gap-2">
              {Object.entries(rule.day_assignment).map(([key, value]) => (
                <Badge 
                  key={key} 
                  variant={value === 1 ? "default" : "outline"}
                  className="text-xs"
                >
                  {key.replace("category-", "")} : {value === 1 ? "Complete" : "Incomplete"}
                </Badge>
              ))}
            </div>
          </div>

          {/* Truth Table */}
          <div>
            <h4 className="text-xs font-semibold text-slate-600 mb-2 uppercase">Truth Table</h4>
            {renderTruthTable(rule)}
            <p className="text-xs text-slate-500 mt-2">
              <span className="bg-yellow-50 px-1 py-0.5 rounded">Highlighted row</span> shows current day's assignment
            </p>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="h-full overflow-y-auto bg-slate-50 p-0">
      <div className="mx-auto max-w-[1400px]">
        <header className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-slate-900">CT Mapping</h1>
              <p className="mt-1 text-sm text-slate-500">
                Computational Thinking rules and truth tables for your weekly schedule
              </p>
            </div>

            {/* Top controls - Refresh + Add Proposition */}
            <div className="flex items-center gap-2">
              <Button onClick={fetchTruthTable} disabled={loading}>
                {loading ? "Loading..." : "Refresh Data"}
              </Button>

              <Button onClick={() => setShowAddForm(prev => !prev)} variant={showAddForm ? "default" : "outline"}>
                {showAddForm ? "Close" : `Add Proposition (${selectedDay})`}
              </Button>
            </div>
          </div>

          {/* Inline Add Form (shown when showAddForm) */}
          {showAddForm && (
            <div className="mt-4 rounded-md border border-slate-200 bg-white p-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  value={newRuleText}
                  onChange={e => setNewRuleText(e.target.value)}
                  placeholder="Optional: rule description (eg. focus_block -> steps_goal)"
                  className="border rounded px-3 py-2 text-sm w-full"
                />

                <input
                  value={newPropKey}
                  onChange={e => setNewPropKey(e.target.value)}
                  placeholder="Proposition key (eg. focus_block)"
                  className="border rounded px-3 py-2 text-sm w-full"
                />

                <input
                  value={newPropValue}
                  onChange={e => setNewPropValue(e.target.value)}
                  placeholder="Maps to (eg. category-steps_goal)"
                  className="border rounded px-3 py-2 text-sm w-full"
                />
              </div>

              <div className="mt-3 flex gap-2">
                <Button onClick={handleAddProposition}>Add</Button>
                <Button variant="outline" onClick={() => setShowAddForm(false)}>Cancel</Button>
              </div>

              <p className="mt-2 text-xs text-slate-500"></p>
            </div>
          )}
        </header>

        {error && (
          <div className="mb-6 rounded-lg border border-rose-200 bg-rose-50 p-4">
            <p className="text-sm text-rose-800">{error}</p>
          </div>
        )}

        {loading && !truthTableData && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto mb-4"></div>
              <p className="text-slate-600">Loading truth tables...</p>
            </div>
          </div>
        )}

        {truthTableData && (
          <div>
            {/* Day Selector */}
            <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
              {WEEKDAYS.map((day) => {
                const dayRules = truthTableData[day] || [];
                const satisfiedCount = dayRules.filter(r => r.satisfied).length;
                const totalCount = dayRules.length;
                
                return (
                  <Button
                    key={day}
                    variant={selectedDay === day ? "default" : "outline"}
                    onClick={() => setSelectedDay(day)}
                    className="flex-shrink-0"
                  >
                    <div className="flex flex-col items-start">
                      <span>{day}</span>
                      {totalCount > 0 && (
                        <span className="text-xs opacity-70">
                          {satisfiedCount}/{totalCount}
                        </span>
                      )}
                    </div>
                  </Button>
                );
              })}
            </div>

            {/* Rules for Selected Day */}
            <div className="pb-8">
              {truthTableData[selectedDay] && truthTableData[selectedDay].length > 0 ? (
                <>
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-xl font-semibold text-slate-900">{selectedDay}</h2>
                    <div className="text-sm text-slate-600">
                      {truthTableData[selectedDay].filter(r => r.satisfied).length} of{" "}
                      {truthTableData[selectedDay].length} rules satisfied
                    </div>
                  </div>
                  {truthTableData[selectedDay].map((rule, index) => renderRule(rule, index))}
                </>
              ) : (
                <div className="rounded-lg border border-dashed border-slate-200 bg-white p-10 text-center">
                  <p className="text-slate-500">No rules found for {selectedDay}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

