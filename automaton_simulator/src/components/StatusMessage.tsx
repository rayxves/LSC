import React from "react";
import type { SimulationStatus } from "../types/types";

interface StatusMessageProps {
	status: SimulationStatus;
	message: string;
}

export const StatusMessage: React.FC<StatusMessageProps> = ({
	status,
	message,
}) => {
	return (
		<div
			className={`rounded-xl p-4 border ${
				status === "error"
					? "bg-red-950/20 border-red-900/50 text-red-300"
					: status === "success"
					? "bg-emerald-950/20 border-emerald-900/50 text-emerald-300"
					: "bg-neutral-800/50 border-neutral-700 text-neutral-400"
			}`}>
			<p className="text-sm leading-relaxed font-medium">{message}</p>
		</div>
	);
};
