"use client";

import { useState } from "react";
import { PromptView } from "@/components/PromptView";
import { WorkoutView } from "@/components/WorkoutView";
import { WorkoutPlan } from "@/lib/schema";

export default function Home() {
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async (prompt: string) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate plan");
      }

      const data = await response.json();
      setWorkoutPlan(data);
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-500">
      {!workoutPlan ? (
        <PromptView onSubmit={handleGenerate} isLoading={isLoading} />
      ) : (
        <WorkoutView plan={workoutPlan} />
      )}
    </main>
  );
}
