"use client";

import { useState } from "react";
import { WorkoutPlan } from "@/lib/schema";
import { WeekTabs } from "./workout/WeekTabs";
import { DayCard } from "./workout/DayCard";

interface WorkoutViewProps {
    plan: WorkoutPlan;
}

export function WorkoutView({ plan }: WorkoutViewProps) {
    const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan>(plan);
    const [activeWeek, setActiveWeek] = useState(1);

    const currentWeekIndex = workoutPlan.weeks.findIndex((w) => w.weekNumber === activeWeek);
    const currentWeek = workoutPlan.weeks[currentWeekIndex];

    const handleDeleteExercise = (weekIndex: number, dayIndex: number, exerciseIndex: number) => {
        const newPlan = { ...workoutPlan };
        newPlan.weeks[weekIndex].days[dayIndex].exercises?.splice(exerciseIndex, 1);
        setWorkoutPlan(newPlan);
    };

    const handleReorderExercise = (weekIndex: number, dayIndex: number, exerciseIndex: number, direction: 'up' | 'down') => {
        const newPlan = { ...workoutPlan };
        const exercises = newPlan.weeks[weekIndex].days[dayIndex].exercises;
        if (!exercises) return;

        const targetIndex = direction === 'up' ? exerciseIndex - 1 : exerciseIndex + 1;
        if (targetIndex < 0 || targetIndex >= exercises.length) return;

        // Swap
        [exercises[exerciseIndex], exercises[targetIndex]] = [exercises[targetIndex], exercises[exerciseIndex]];
        setWorkoutPlan(newPlan);
    };

    return (
        <div className="min-h-screen flex flex-col font-sans bg-gray-50">
            {/* Full-width White Header with Logo */}
            <header className="w-full bg-white py-4 flex justify-center shadow-sm mb-6 border-b border-gray-100">
                <div className="relative w-48 h-12">
                    <img src="/logo.png" alt="Maxed AI" className="object-contain w-full h-full" />
                </div>
            </header>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 flex-1 w-full flex flex-col">

                {/* Week Tabs */}
                <WeekTabs
                    weeks={workoutPlan.weeks}
                    activeWeek={activeWeek}
                    onWeekChange={setActiveWeek}
                />

                {/* Workout Cards */}
                <div className="flex-1 space-y-8 overflow-y-auto pb-8">
                    {currentWeek?.days.map((day, dayIdx) => (
                        <DayCard
                            key={day.dayNumber}
                            day={day}
                            weekIndex={currentWeekIndex}
                            dayIndex={dayIdx}
                            onDeleteExercise={handleDeleteExercise}
                            onReorderExercise={handleReorderExercise}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

