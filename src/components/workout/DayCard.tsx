import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

interface Exercise {
    circuit: string;
    name: string;
    sets: number;
    reps: string;
    notes: string;
}

interface Day {
    dayNumber: number;
    title: string;
    isRestDay: boolean;
    exercises?: Exercise[];
}

interface DayCardProps {
    day: Day;
    weekIndex: number;
    dayIndex: number;
    onDeleteExercise: (weekIndex: number, dayIndex: number, exerciseIndex: number) => void;
    onReorderExercise: (weekIndex: number, dayIndex: number, exerciseIndex: number, direction: 'up' | 'down') => void;
}

export function DayCard({ day, weekIndex, dayIndex, onDeleteExercise, onReorderExercise }: DayCardProps) {
    return (
        <div className="space-y-0 shadow-sm rounded-lg overflow-hidden">
            <h2 className={`text-base font-bold px-6 py-3 flex items-center gap-2 ${day.isRestDay ? "bg-gray-200 text-zinc-700" : "bg-indigo-200 text-zinc-900"}`}>
                Day {day.dayNumber} – {day.title}
            </h2>

            {day.isRestDay ? (
                <div className="bg-white p-6 mb-2">
                    <p className="text-sm text-muted-foreground italic">Rest and Recovery</p>
                </div>
            ) : (
                day.exercises && day.exercises.length > 0 && (
                    <div className="bg-white p-2">
                        <Table className="border-separate border-spacing-y-2">
                            <TableHeader>
                                <TableRow className="bg-gray-50 hover:bg-gray-50 border-none rounded-md">
                                    <TableHead className="w-[60px] text-center font-semibold text-zinc-600 py-3 h-auto text-[11px] uppercase first:rounded-l-md">Circuits</TableHead>
                                    <TableHead className="font-semibold text-zinc-600 py-3 h-auto text-[11px] uppercase">Exercise</TableHead>
                                    <TableHead className="w-[60px] font-semibold text-zinc-600 py-3 h-auto text-[11px] uppercase">Sets</TableHead>
                                    <TableHead className="w-[100px] font-semibold text-zinc-600 py-3 h-auto text-[11px] uppercase">Reps</TableHead>
                                    <TableHead className="font-semibold text-zinc-600 py-3 h-auto text-[11px] uppercase">Notes</TableHead>
                                    <TableHead className="w-[80px] py-3 h-auto last:rounded-r-md"></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {day.exercises.map((exercise, idx) => (
                                    <TableRow key={idx} className="bg-white hover:bg-gray-50 border border-gray-100 shadow-sm transition-shadow rounded-md group">
                                        <TableCell className="font-medium text-center py-4 h-auto text-zinc-600 border-l border-t border-b border-gray-100 rounded-l-md">
                                            {exercise.circuit}
                                        </TableCell>
                                        <TableCell className="py-4 h-auto font-medium text-zinc-900 border-t border-b border-gray-100">{exercise.name}</TableCell>
                                        <TableCell className="py-4 h-auto text-zinc-600 border-t border-b border-gray-100">{exercise.sets}</TableCell>
                                        <TableCell className="py-4 h-auto text-zinc-600 border-t border-b border-gray-100">{exercise.reps}</TableCell>
                                        <TableCell className="text-zinc-500 italic py-4 h-auto text-[12px] border-t border-b border-gray-100">
                                            {exercise.notes}
                                        </TableCell>
                                        <TableCell className="py-2 h-auto border-r border-t border-b border-gray-100 rounded-r-md">
                                            <div className="flex items-center justify-end gap-2 pr-2 opacity-100 sm:opacity-40 sm:group-hover:opacity-100 transition-opacity">
                                                <div
                                                    className="p-1.5 hover:bg-zinc-100 rounded cursor-pointer transition-colors"
                                                    onClick={() => onDeleteExercise(weekIndex, dayIndex, idx)}
                                                    title="Delete"
                                                >
                                                    <img src="/delete.png" alt="Delete" className="w-3.5 h-4 object-contain opacity-60 hover:opacity-100" />
                                                </div>
                                                <div
                                                    className="p-1.5 hover:bg-zinc-100 rounded cursor-pointer transition-colors"
                                                    onClick={() => onReorderExercise(weekIndex, dayIndex, idx, 'up')}
                                                    title="Move Up"
                                                >
                                                    <img
                                                        src="/reorder.png"
                                                        alt="Reorder"
                                                        className="w-4 h-5 object-contain opacity-60 hover:opacity-100"
                                                    />
                                                </div>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )
            )}
        </div>
    );
}
