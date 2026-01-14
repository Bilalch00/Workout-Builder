import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WorkoutPlan } from "@/lib/schema";

interface WeekTabsProps {
    weeks: WorkoutPlan["weeks"];
    activeWeek: number;
    onWeekChange: (week: number) => void;
}

export function WeekTabs({ weeks, activeWeek, onWeekChange }: WeekTabsProps) {
    return (
        <div className="flex justify-start w-full mb-8">
            <Tabs
                value={activeWeek.toString()}
                onValueChange={(v) => onWeekChange(parseInt(v))}
            >
                <TabsList className="bg-transparent gap-3 flex-wrap h-auto justify-start p-0">
                    {weeks.map((week) => (
                        <TabsTrigger
                            key={week.weekNumber}
                            value={week.weekNumber.toString()}
                            className="px-6 py-2.5 text-sm font-semibold rounded-md transition-all 
                                data-[state=active]:bg-indigo-500 data-[state=active]:text-white data-[state=active]:shadow-md 
                                data-[state=inactive]:bg-white data-[state=inactive]:text-zinc-900 
                                border border-transparent shadow-sm hover:bg-gray-50"
                        >
                            Week {week.weekNumber}
                        </TabsTrigger>
                    ))}
                </TabsList>
            </Tabs>
        </div>
    );
}
