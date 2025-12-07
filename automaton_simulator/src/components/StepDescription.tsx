import React from "react";
import { Info } from "lucide-react";

interface StepDescriptionProps {
	description: string;
	isRunning: boolean;
}

export const StepDescription: React.FC<StepDescriptionProps> = ({
	description,
	isRunning,
}) => {
	if (!description || !isRunning) return null;

	return (
		<div className="mt-4 bg-blue-950/20 border border-blue-900/50 rounded-xl p-4">
			<div className="flex items-start gap-3">
				<Info
					size={18}
					className="text-blue-400 mt-0.5 flex-shrink-0"
				/>
				<p className="text-sm text-blue-300 leading-relaxed">{description}</p>
			</div>
		</div>
	);
};
