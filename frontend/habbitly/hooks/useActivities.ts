"use client";

import { useState, useEffect } from "react";
import { HabitActivity, starterActivities } from "@/app/lib/library";

const STORAGE_KEY = "habit-activities";

export function useActivities() {
  const [activities, setActivities] = useState<HabitActivity[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load activities from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setActivities(parsed);
      } else {
        // First time - use starter activities
        setActivities(starterActivities);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(starterActivities));
      }
    } catch (error) {
      console.error("Error loading activities from localStorage:", error);
      setActivities(starterActivities);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Save to localStorage whenever activities change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(activities));
      } catch (error) {
        console.error("Error saving activities to localStorage:", error);
      }
    }
  }, [activities, isLoaded]);

  return { activities, setActivities, isLoaded };
}