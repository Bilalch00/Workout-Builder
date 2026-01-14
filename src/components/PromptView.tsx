"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send } from "lucide-react";
import { Card } from "@/components/ui/card";

interface PromptViewProps {
    onSubmit: (prompt: string) => void;
    isLoading: boolean;
}

export function PromptView({ onSubmit, isLoading }: PromptViewProps) {
    const [prompt, setPrompt] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (prompt.trim() && !isLoading) {
            onSubmit(prompt);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[80vh] px-4">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight mb-4">
                    Smarter training starts here
                </h1>
                <p className="text-muted-foreground text-lg">
                    Chat with AI to build custom fitness plans
                </p>
            </div>

            <Card className="w-full max-w-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border-none relative">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                        <Textarea
                            placeholder="Describe what are we building today..."
                            className="min-h-[150px] resize-none border-none focus-visible:ring-0 text-lg p-0 placeholder:text-gray-300"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter" && !e.shiftKey) {
                                    e.preventDefault();
                                    handleSubmit(e);
                                }
                            }}
                        />
                        <div className="flex justify-end items-center mt-4 gap-3">
                            <span className="text-xs text-gray-300">
                                {prompt.length}/1000
                            </span>
                            <Button
                                type="submit"
                                size="icon"
                                disabled={!prompt.trim() || isLoading}
                                className="rounded-full w-10 h-10 bg-indigo-500 hover:bg-indigo-600 text-white shadow-none disabled:opacity-50 disabled:bg-indigo-100 disabled:text-indigo-500"
                            >
                                <Send className={`w-5 h-5 ${isLoading ? "animate-pulse" : ""} ml-0.5`} />
                            </Button>
                        </div>
                    </div>
                </form>
            </Card>
        </div>
    );
}
