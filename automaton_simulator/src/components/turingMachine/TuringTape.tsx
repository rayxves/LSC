import React from "react";
import type { TapeCell } from "../../types/types";

interface TuringTapeProps {
	tape: TapeCell[];
	head: number;
}

export const TuringTape: React.FC<TuringTapeProps> = ({ tape, head }) => {
	if (tape.length === 0) return null;

	return (
		<div className="mb-6">
			<div className="flex gap-1 flex-wrap mb-4">
				{tape.map((cell, i) => (
					<div
						key={i}
						className={`w-14 h-14 flex items-center justify-center font-mono text-lg rounded-lg border-2 transition-all duration-300 relative ${
							cell.type === "marked-a"
								? "bg-red-900/30 border-red-600 text-red-300"
								: cell.type === "marked-b"
								? "bg-blue-900/30 border-blue-600 text-blue-300"
								: cell.type === "marked-c"
								? "bg-green-900/30 border-green-600 text-green-300"
								: cell.type === "blank"
								? "bg-neutral-800/30 border-neutral-700 text-neutral-500"
								: "bg-neutral-800/50 border-neutral-600 text-neutral-300"
						} ${i === head ? "ring-4 ring-amber-500 scale-110" : ""}`}>
						{cell.char}
						{i === head && (
							<div className="absolute -bottom-6 text-xs text-amber-400">▲</div>
						)}
					</div>
				))}
			</div>

			<div className="flex items-center gap-4 text-sm mb-4">
				<div className="flex items-center gap-2">
					<div className="w-4 h-4 bg-red-900/30 border-2 border-red-600 rounded"></div>
					<span className="text-neutral-400">X (a marcado)</span>
				</div>
				<div className="flex items-center gap-2">
					<div className="w-4 h-4 bg-blue-900/30 border-2 border-blue-600 rounded"></div>
					<span className="text-neutral-400">Y (b marcado)</span>
				</div>
				<div className="flex items-center gap-2">
					<div className="w-4 h-4 bg-green-900/30 border-2 border-green-600 rounded"></div>
					<span className="text-neutral-400">Z (c marcado)</span>
				</div>
			</div>
		</div>
	);
};
