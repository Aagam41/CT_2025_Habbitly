"use client";

import * as React from "react";
import { FormEvent, useMemo, useState, useEffect } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Label } from "@/app/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  EmojiPicker,
  EmojiPickerSearch,
  EmojiPickerContent,
  EmojiPickerFooter,
} from "@/components/ui/emoji-picker";

import { HabitActivity, HabitCategory, WeeklyActivities } from "@/app/lib/library";
import { useActivities } from "@/hooks/useActivities";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;
const SCHEDULE_STORAGE_KEY = "weekly-schedule";

type Weekday = typeof WEEKDAYS[number];

type Scheduled = { 
  id: string; 
  activityId: string; 
  day: Weekday; 
  startTime: string; 
  endTime: string; 
  completed?: boolean;
};

export default function WeekTodoList() {
  const { activities, setActivities, isLoaded } = useActivities();
  const [scheduled, setScheduled] = useState<Scheduled[]>([]);
  const [errors, setErrors] = useState<string | null>(null);
  const [scheduleLoaded, setScheduleLoaded] = useState(false);

  const [showAddPopover, setShowAddPopover] = useState(false);

  const [draft, setDraft] = useState({ name: "", description: "", category: "Health" as HabitCategory, icon: "✨" });

  const [scheduleForm, setScheduleForm] = useState({ 
    activityId: "", 
    day: WEEKDAYS[0], 
    startTime: "09:00",
    endTime: "10:00"
  });

  // Load schedule from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SCHEDULE_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setScheduled(parsed);
      }
    } catch (error) {
      console.error("Error loading schedule from localStorage:", error);
    } finally {
      setScheduleLoaded(true);
    }
  }, []);

  // Save schedule to localStorage whenever it changes
  useEffect(() => {
    if (scheduleLoaded) {
      try {
        localStorage.setItem(SCHEDULE_STORAGE_KEY, JSON.stringify(scheduled));
      } catch (error) {
        console.error("Error saving schedule to localStorage:", error);
      }
    }
  }, [scheduled, scheduleLoaded]);

  const addActivity = (e?: FormEvent) => {
    e?.preventDefault();
    if (!draft.name.trim()) {
      setErrors("Activity title required");
      return;
    }
    const newAct: HabitActivity = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, ...draft } as HabitActivity;
    setActivities((s) => [newAct, ...s]);
    setDraft({ name: "", description: "", category: draft.category, icon: draft.icon });
    setErrors(null);
  };

  const scheduleActivity = (activityId: string, day: Weekday, startTime: string, endTime: string) => {
    // Validate times
    if (startTime >= endTime) {
      setErrors("End time must be after start time");
      return;
    }

    const entry: Scheduled = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      activityId,
      day,
      startTime,
      endTime,
      completed: false
    };
    setScheduled((s) => [...s, entry].sort((a, b) => a.startTime.localeCompare(b.startTime)));
    setErrors(null);
  };

  const toggleCompleted = (id: string) => {
    setScheduled((s) => s.map((x) => (x.id === id ? { ...x, completed: !x.completed } : x)));
  };

  const removeScheduled = (id: string) => setScheduled((s) => s.filter((x) => x.id !== id));

  const resetToDefaultSchedule = () => {
    if (confirm("Are you sure you want to reset the schedule to default? This will remove all current activities.")) {
      setScheduled(WeeklyActivities);
      setErrors(null);
    }
  };

  const byDay = useMemo(() => {
    const map: Record<Weekday, Scheduled[]> = {
      Mon: [], Tue: [], Wed: [], Thu: [], Fri: [], Sat: [], Sun: [],
    } as any;
    scheduled.forEach((s) => map[s.day].push(s));
    WEEKDAYS.forEach((d) => map[d].sort((a, b) => a.startTime.localeCompare(b.startTime)));
    return map;
  }, [scheduled]);

  if (!isLoaded || !scheduleLoaded) {
    return (
      <div className="min-h-screen bg-slate-50 p-6 flex items-center justify-center">
        <div className="text-slate-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-slate-50 p-6">
      <div className="mx-auto">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Week To-Do</h1>
            <p className="mt-1 text-sm text-slate-500">
              A 7-column weekly todo list — schedule activities with time ranges
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              onClick={resetToDefaultSchedule}
              className="text-slate-600"
            >
              🔄 Reset to Default
            </Button>

            <Popover open={showAddPopover} onOpenChange={setShowAddPopover}>
              <PopoverTrigger asChild>
                <Button className="ml-2">+ Add</Button>
              </PopoverTrigger>
              <PopoverContent className="w-[360px] p-4">
                <h4 className="text-sm font-medium">Add to week</h4>

                <div className="mt-3 space-y-3">
                  <div>
                    <Label className="text-xs">Activity</Label>
                    <select
                      className="w-full rounded border px-2 py-1"
                      value={scheduleForm.activityId}
                      onChange={(e) =>
                        setScheduleForm((p) => ({ ...p, activityId: e.target.value }))
                      }
                    >
                      <option value="">— choose —</option>
                      {activities.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.icon} {a.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <Label className="text-xs">Day</Label>
                    <select
                      className="w-full rounded border px-2 py-1"
                      value={scheduleForm.day}
                      onChange={(e) =>
                        setScheduleForm((p) => ({ ...p, day: e.target.value as Weekday }))
                      }
                    >
                      {WEEKDAYS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label className="text-xs">Start Time</Label>
                      <Input
                        type="time"
                        value={scheduleForm.startTime}
                        onChange={(e) =>
                          setScheduleForm((p) => ({ ...p, startTime: e.target.value }))
                        }
                      />
                    </div>

                    <div>
                      <Label className="text-xs">End Time</Label>
                      <Input
                        type="time"
                        value={scheduleForm.endTime}
                        onChange={(e) =>
                          setScheduleForm((p) => ({ ...p, endTime: e.target.value }))
                        }
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowAddPopover(false)}>
                      Cancel
                    </Button>
                    <Button
                      onClick={() => {
                        if (!scheduleForm.activityId) {
                          setErrors("Pick an activity to schedule");
                          return;
                        }
                        scheduleActivity(
                          scheduleForm.activityId,
                          scheduleForm.day,
                          scheduleForm.startTime || "09:00",
                          scheduleForm.endTime || "10:00"
                        );
                        setShowAddPopover(false);
                        setScheduleForm({ activityId: "", day: WEEKDAYS[0], startTime: "09:00", endTime: "10:00" });
                      }}
                    >
                      Add
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">New Activity</Button>
              </PopoverTrigger>
              <PopoverContent className="w-[420px] p-4">
                <h4 className="text-sm font-medium">Create activity</h4>
                <form
                  className="mt-3 space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    addActivity();
                  }}
                >
                  <div>
                    <Label className="text-xs">Title</Label>
                    <Input
                      value={draft.name}
                      onChange={(e) => setDraft((p) => ({ ...p, name: e.target.value }))}
                      placeholder="e.g. Morning run"
                    />
                  </div>

                  <div>
                    <Label className="text-xs">Emoji</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        value={draft.icon}
                        onChange={(e) => setDraft((p) => ({ ...p, icon: e.target.value }))}
                        placeholder="Emoji (e.g. 🏃)"
                      />
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button variant="ghost">Picker</Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-[320px] p-0">
                          <EmojiPicker
                            onEmojiSelect={({ emoji }: any) =>
                              setDraft((p) => ({
                                ...p,
                                icon:
                                  typeof emoji === "string"
                                    ? emoji
                                    : emoji?.character || emoji?.native || "✨",
                              }))
                            }
                          >
                            <EmojiPickerSearch />
                            <EmojiPickerContent />
                            <EmojiPickerFooter />
                          </EmojiPicker>
                        </PopoverContent>
                      </Popover>
                    </div>
                  </div>

                  <div>
                    <Label className="text-xs">Description</Label>
                    <Textarea
                      value={draft.description}
                      onChange={(e) =>
                        setDraft((p) => ({ ...p, description: e.target.value }))
                      }
                      rows={2}
                    />
                  </div>

                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setDraft({
                          name: "",
                          description: "",
                          category: "Health" as HabitCategory,
                          icon: "✨",
                        });
                        setErrors(null);
                      }}
                    >
                      Reset
                    </Button>
                    <Button type="submit" className="bg-slate-900 text-white">
                      Create
                    </Button>
                  </div>
                </form>
              </PopoverContent>
            </Popover>
          </div>
        </header>

        <main className="grid gap-6">
          {errors && <div className="text-sm text-rose-600">{errors}</div>}

          <div className="grid grid-cols-7 gap-4">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="rounded-lg border border-slate-200 bg-white p-3"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium">{day}</div>
                  <div className="text-xs text-slate-500">
                    {byDay[day as Weekday].length} items
                  </div>
                </div>

                <div className="space-y-2 min-h-[200px]">
                  {byDay[day as Weekday].length === 0 ? (
                    <div className="text-xs text-slate-400">No items</div>
                  ) : (
                    byDay[day as Weekday].map((s) => {
                      const act = activities.find((a) => a.id === s.activityId);
                      if (!act) return null;
                      
                      return (
                        <div
                          key={s.id}
                          className="flex items-start justify-between rounded border p-2 bg-slate-50"
                        >
                          <div className="flex items-start gap-2 flex-1">
                            <input
                              type="checkbox"
                              checked={s.completed}
                              onChange={() => toggleCompleted(s.id)}
                              className="mt-1"
                            />

                            <div className="text-sm">{act.icon}</div>

                            <div
                              className={
                                s.completed ? "line-through opacity-50" : ""
                              }
                            >
                              <div className="text-xs font-medium">
                                {act.name}
                              </div>
                              <div className="text-xs text-slate-600">
                                {s.startTime} - {s.endTime}
                              </div>
                            </div>
                          </div>

                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-rose-600 h-6 w-6 p-0"
                            onClick={() => removeScheduled(s.id)}
                          >
                            🗑️
                          </Button>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="mt-3">
                  <details>
                    <summary className="cursor-pointer text-xs text-slate-600">
                      + Quick add
                    </summary>
                    <div className="mt-2 space-y-2">
                      <select
                        className="w-full rounded border px-2 py-1 text-sm"
                        onChange={(e) =>
                          setScheduleForm((p) => ({
                            ...p,
                            activityId: e.target.value,
                          }))
                        }
                        value={scheduleForm.activityId}
                      >
                        <option value="">— choose activity —</option>
                        {activities.map((a) => (
                          <option key={a.id} value={a.id}>
                            {a.icon} {a.name}
                          </option>
                        ))}
                      </select>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label className="text-xs">Start</Label>
                          <Input
                            type="time"
                            value={scheduleForm.startTime}
                            onChange={(e) =>
                              setScheduleForm((p) => ({
                                ...p,
                                startTime: e.target.value,
                              }))
                            }
                          />
                        </div>
                        <div>
                          <Label className="text-xs">End</Label>
                          <Input
                            type="time"
                            value={scheduleForm.endTime}
                            onChange={(e) =>
                              setScheduleForm((p) => ({
                                ...p,
                                endTime: e.target.value,
                              }))
                            }
                          />
                        </div>
                      </div>

                      <Button
                        onClick={() => {
                          if (!scheduleForm.activityId) {
                            setErrors("Pick activity");
                            return;
                          }
                          scheduleActivity(
                            scheduleForm.activityId,
                            day as Weekday,
                            scheduleForm.startTime || "09:00",
                            scheduleForm.endTime || "10:00"
                          );
                          setScheduleForm((p) => ({
                            ...p,
                            activityId: "",
                            startTime: "09:00",
                            endTime: "10:00",
                          }));
                        }}
                        className="w-full"
                      >
                        Add
                      </Button>
                    </div>
                  </details>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-medium mb-3">All activities</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {activities.map((a) => (
                <div
                  key={a.id}
                  className="rounded-lg border border-slate-200 bg-white p-3 flex items-start justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{a.icon}</div>
                    <div>
                      <div className="text-sm font-medium">{a.name}</div>
                      <div className="text-xs text-slate-500">
                        {a.description}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setScheduleForm({
                          activityId: a.id,
                          day: WEEKDAYS[0],
                          startTime: "09:00",
                          endTime: "10:00",
                        });
                        setShowAddPopover(true);
                      }}
                    >
                      Add to week
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}