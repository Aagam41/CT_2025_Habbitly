"use client";

import * as React from "react";
import { FormEvent, useMemo, useState } from "react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Textarea } from "@/app/components/ui/textarea";
import { Label } from "@/app/components/ui/label";

import {
  EmojiPicker,
  EmojiPickerSearch,
  EmojiPickerContent,
  EmojiPickerFooter,
} from "@/components/ui/emoji-picker";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

import { HabitActivity, HabitCategory } from "@/app/lib/library";
import { useActivities } from "@/hooks/useActivities";

type DraftActivity = {
  name: string;
  description: string;
  category: HabitCategory;
  icon: string;
};

type CategoryData = {
  name: string;
  color: string;
  description: string;
};

export default function ActivitiesPage() {
  const { activities, setActivities, isLoaded } = useActivities();
  const [filter, setFilter] = useState<string>("All");
  const [draft, setDraft] = useState<DraftActivity>({
    name: "",
    description: "",
    category: "Health",
    icon: "✨",
  });
  const [errors, setErrors] = useState<string | null>(null);

  const [customCategories, setCustomCategories] = useState<CategoryData[]>([
    { name: "Health", color: "#10b981", description: "Physical and mental wellbeing" },
    { name: "Work", color: "#3b82f6", description: "Professional tasks and goals" },
    { name: "Learning", color: "#8b5cf6", description: "Education and skill development" },
    { name: "Social", color: "#ec4899", description: "Relationships and connections" },
    { name: "Creative", color: "#f59e0b", description: "Art and creative pursuits" },
    { name: "Finance", color: "#059669", description: "Money and investments" },
    { name: "Mindfulness", color: "#6366f1", description: "Meditation and reflection" },
    { name: "Fitness", color: "#ef4444", description: "Exercise and physical activity" },
  ]);

  const [categoryPopoverOpen, setCategoryPopoverOpen] = useState(false);
  const [newCategory, setNewCategory] = useState<CategoryData>({ name: "", color: "#3b82f6", description: "" });
  const [formEmojiOpen, setFormEmojiOpen] = useState(false);
  const [selectedEmoji, setSelectedEmoji] = useState<string>(draft.icon || "✨");
  const [editingActivityId, setEditingActivityId] = useState<string | null>(null);

  const getCategoryColor = (categoryName: string) => {
    return customCategories.find((c) => c.name === categoryName)?.color || "#64748b";
  };

  const handleAddCategory = () => {
    if (!newCategory.name.trim()) return;
    setCustomCategories((prev) => [...prev, newCategory]);
    setDraft((prev) => ({ ...prev, category: newCategory.name as HabitCategory }));
    setNewCategory({ name: "", color: "#3b82f6", description: "" });
    setCategoryPopoverOpen(false);
  };

  const filteredActivities = useMemo(() => {
    if (filter === "All") return activities;
    return activities.filter((activity) => activity.category === filter);
  }, [activities, filter]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!draft.name.trim()) {
      setErrors("Give the activity a title.");
      return;
    }
    if (!draft.description.trim()) {
      setErrors("Add at least one line of description.");
      return;
    }
    const newActivity: HabitActivity = {
      id: `${Date.now()}-${Math.round(Math.random() * 1000)}`,
      ...draft,
    };
    setActivities((prev) => [newActivity, ...prev]);
    setDraft({ name: "", description: "", category: draft.category, icon: selectedEmoji });
    setErrors(null);
  };

  const handleFormEmojiSelect = ({ emoji }: any) => {
    const char = typeof emoji === "string" ? emoji : emoji?.character || emoji?.native || "✨";
    setSelectedEmoji(char);
    setDraft((prev) => ({ ...prev, icon: char }));
    setFormEmojiOpen(false);
  };

  const handleActivityEmojiSelect = (activityId: string) => ({ emoji }: any) => {
    const char = typeof emoji === "string" ? emoji : emoji?.character || emoji?.native || "✨";
    setActivities((prev) => prev.map((a) => (a.id === activityId ? { ...a, icon: char } : a)));
    setEditingActivityId(null);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-50 p-6 flex items-center justify-center">
        <div className="text-slate-600">Loading activities...</div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-slate-50 p-6">
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Activities</h1>
            <p className="mt-1 text-sm text-slate-500">Define and organize your routines</p>
          </div>
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <div className="text-slate-900 font-medium">{activities.length}</div>
            <div>activities</div>
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-[420px_1fr]">
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-medium text-slate-900">New Activity</h2>
            <p className="mt-1 text-sm text-slate-500">Fill in the details below</p>

            <form className="mt-6 flex flex-col gap-4" onSubmit={handleSubmit}>
              <div>
                <Label className="text-xs font-medium uppercase tracking-wide text-slate-600">Title</Label>
                <Input
                  value={draft.name}
                  onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Morning run"
                />
              </div>

              <div>
                <Label className="text-xs font-medium uppercase tracking-wide text-slate-600">Description</Label>
                <Textarea
                  rows={3}
                  value={draft.description}
                  onChange={(e) => setDraft((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Add a short description"
                />
              </div>

              <div className="flex items-center justify-between">
                <Label className="text-xs font-medium uppercase tracking-wide text-slate-600">Category</Label>

                <Popover open={categoryPopoverOpen} onOpenChange={setCategoryPopoverOpen}>
                  <PopoverTrigger asChild>
                    <Button type="button" size="sm" variant="ghost" className="text-xs">+ Add Category</Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[320px] p-4">
                    <div className="space-y-3">
                      <div>
                        <Label className="text-xs">Name</Label>
                        <Input value={newCategory.name} onChange={(e) => setNewCategory((prev) => ({ ...prev, name: e.target.value }))} placeholder="e.g., Hobbies" />
                      </div>
                      <div>
                        <Label className="text-xs">Description</Label>
                        <Input value={newCategory.description} onChange={(e) => setNewCategory((prev) => ({ ...prev, description: e.target.value }))} placeholder="Optional" />
                      </div>
                      <div>
                        <Label className="text-xs">Color</Label>
                        <div className="flex items-center gap-2">
                          <input type="color" value={newCategory.color} onChange={(e) => setNewCategory((prev) => ({ ...prev, color: e.target.value }))} className="h-8 w-10 rounded border" />
                          <Input value={newCategory.color} onChange={(e) => setNewCategory((prev) => ({ ...prev, color: e.target.value }))} placeholder="#3b82f6" />
                        </div>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button type="button" variant="outline" onClick={() => setCategoryPopoverOpen(false)}>Cancel</Button>
                        <Button type="button" onClick={handleAddCategory} className="bg-slate-900 text-white">Add</Button>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              <div className="mt-2 flex flex-wrap gap-2">
                {customCategories.map((c) => (
                  <Button
                    key={c.name}
                    type="button"
                    size="sm"
                    variant={draft.category === c.name ? undefined : "outline"}
                    onClick={() => setDraft((prev) => ({ ...prev, category: c.name as HabitCategory }))}
                    className={"h-8 px-3 text-xs font-medium cursor-pointer"}
                    style={{ 
                      backgroundColor: draft.category === c.name ? c.color + '20' : "#ffffff", 
                      color: draft.category === c.name ? c.color : "#000000",
                      borderColor: draft.category === c.name ? c.color : "#00000020",
                    }}
                  >
                    {c.name}
                  </Button>
                ))}
              </div>

              <div>
                <Label className="text-xs font-medium uppercase tracking-wide text-slate-600">Icon</Label>

                <div className="mt-2 flex items-center gap-3">
                  <Popover open={formEmojiOpen} onOpenChange={setFormEmojiOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="h-12 w-12 text-2xl cursor-pointer">{selectedEmoji}</Button>
                    </PopoverTrigger>
                    <PopoverContent className="p-0">
                      <EmojiPicker onEmojiSelect={handleFormEmojiSelect} className="h-[340px]">
                        <EmojiPickerSearch />
                        <EmojiPickerContent />
                        <EmojiPickerFooter />
                      </EmojiPicker>
                    </PopoverContent>
                  </Popover>

                  <div className="flex-1 text-sm text-slate-600">Choose an emoji to represent this activity.</div>
                </div>
              </div>

              {errors && <div className="text-sm text-rose-600">{errors}</div>}

              <div className="mt-4 flex gap-2">
                <Button type="submit" className="flex-1 bg-slate-900 text-white">Save Activity</Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setDraft({ name: "", description: "", category: draft.category, icon: selectedEmoji });
                    setErrors(null);
                  }}
                >
                  Reset
                </Button>
              </div>
            </form>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-medium text-slate-900">Saved Activities</h2>
              <div className="flex items-center gap-2">
                <Button size="sm" variant={filter === "All" ? undefined : "outline"} onClick={() => setFilter("All")}>All</Button>
                {customCategories.map((c) => (
                  <Button key={c.name} size="sm" variant={filter === c.name ? undefined : "outline"} onClick={() => setFilter(c.name)} style={{ borderColor: filter === c.name ? c.color : undefined, backgroundColor: filter === c.name ? c.color : undefined, color: filter === c.name ? '#fff' : undefined }}> {c.name} </Button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredActivities.length === 0 ? (
                <div className="col-span-full rounded-lg border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-400">No activities found</div>
              ) : (
                filteredActivities.map((activity) => {
                  const categoryColor = getCategoryColor(activity.category);
                  return (
                    <div key={activity.id} className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg text-2xl p-2">
                            {activity.icon || selectedEmoji}
                          </div>

                          <div>
                            <h3 className="text-sm font-medium text-slate-900">{activity.name}</h3>
                            <div className="mt-1 text-xs text-slate-500">{activity.description}</div>
                          </div>
                        </div>

                        <div>
                          <span className="rounded-full px-2 py-0.5 text-xs font-medium" style={{ backgroundColor: categoryColor + '20', color: categoryColor }}>{activity.category}</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}