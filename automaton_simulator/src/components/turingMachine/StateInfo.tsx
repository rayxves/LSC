import React from "react";

interface StateInfoProps {
	state: string;
	head: number;
	step: number;
}

export const StateInfo: React.FC<StateInfoProps> = ({ state, head, step }) => {
	return (
		<div className="bg-neutral-950 border border-neutral-800 rounded-xl p-4 space-y-2">
			<div className="flex items-center justify-between">
				<span className="text-sm text-neutral-500">Estado Atual:</span>
				<span
					className={`text-lg font-mono font-bold ${
						state === "qaccept"
							? "text-emerald-400"
							: state === "qreject"
							? "text-red-400"
							: "text-blue-400"
					}`}>
					{state}
				</span>
			</div>
			<div className="flex items-center justify-between">
				<span className="text-sm text-neutral-500">Posição da Cabeça:</span>
				<span className="text-lg font-mono text-amber-400">{head}</span>
			</div>
			<div className="flex items-center justify-between">
				<span className="text-sm text-neutral-500">Passo:</span>
				<span className="text-lg font-mono text-neutral-300">{step}</span>
			</div>
		</div>
	);
};
