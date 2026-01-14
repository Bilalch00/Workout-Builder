import { z } from "zod";

export const ExerciseSchema = z.object({
  circuit: z.string().describe("The circuit label, e.g., A, B, C, etc."),
  name: z.string().describe("The name of the exercise"),
  sets: z.number().describe("Number of sets"),
  reps: z.string().describe("Number of reps or rep range, e.g., '12, 10, 8' or '8-12'"),
  notes: z.string().describe("Specific notes for the exercise"),
});

export const DaySchema = z.object({
  dayNumber: z.number().describe("The day number in the week (1-7)"),
  title: z.string().describe("The title of the workout for this day, e.g., 'Upper Body'"),
  isRestDay: z.boolean().describe("Whether this is a rest day"),
  exercises: z.array(ExerciseSchema).describe("List of exercises for this day"),
});

export const WeekSchema = z.object({
  weekNumber: z.number().describe("The week number in the program"),
  days: z.array(DaySchema).describe("List of days in this week"),
});

export const WorkoutPlanSchema = z.object({
  name: z.string().describe("The name of the workout program"),
  description: z.string().describe("A brief description of the program"),
  weeks: z.array(WeekSchema).describe("The multi-week workout program"),
});

export type WorkoutPlan = z.infer<typeof WorkoutPlanSchema>;
export type Week = z.infer<typeof WeekSchema>;
export type Day = z.infer<typeof DaySchema>;
export type Exercise = z.infer<typeof ExerciseSchema>;
