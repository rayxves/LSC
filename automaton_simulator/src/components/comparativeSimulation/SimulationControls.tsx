import React from "react";
import { Play, RotateCcw } from "lucide-react";

interface SimulationControlsProps {
	input: string;
	setInput: (value: string) => void;
	isSimulating: boolean;
	onStart: () => void;
	onReset: () => void;
	simulationSpeed: number;
	setSimulationSpeed: (value: number) => void;
}

export const SimulationControls: React.FC<SimulationControlsProps> = ({
	input,
	setInput,
	isSimulating,
	onStart,
	onReset,
	simulationSpeed,
	setSimulationSpeed,
}) => {
	const examples = [
		{ label: "abc (n=1)", value: "abc" },
		{ label: "aabbcc (n=2)", value: "aabbcc" },
		{ label: "aaabbbccc (n=3)", value: "aaabbbccc" },
		{ label: "aabbc (❌ inválida)", value: "aabbc", error: true },
		{ label: "aaabbcc (❌ inválida)", value: "aaabbcc", error: true },
	];

	return (
		<div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-2xl">
			<div className="flex flex-col md:flex-row gap-6 items-end">
				<div className="flex-1">
					<label className="block text-sm font-medium text-neutral-400 mb-3">
						Cadeia de teste (formato: a<sup>n</sup>b<sup>n</sup>c<sup>n</sup>)
					</label>
					<input
						type="text"
						value={input}
						onChange={(e) => setInput(e.target.value.toLowerCase())}
						disabled={isSimulating}
						className="w-full px-5 py-4 bg-neutral-950 border border-neutral-700 rounded-xl text-xl font-mono focus:border-neutral-500 focus:outline-none transition disabled:opacity-50"
						placeholder="aaabbbccc"
					/>
				</div>

				<div className="flex gap-3">
					<button
						onClick={onStart}
						disabled={isSimulating}
						className="px-8 py-4 bg-neutral-100 text-neutral-950 rounded-xl font-medium hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2">
						<Play size={20} />
						Comparar LC vs LSC
					</button>
					<button
						onClick={onReset}
						disabled={isSimulating}
						className="px-8 py-4 bg-neutral-800 text-neutral-100 rounded-xl font-medium hover:bg-neutral-700 disabled:opacity-50 transition flex items-center gap-2">
						<RotateCcw size={20} />
						Reiniciar
					</button>
				</div>
			</div>

			<div className="flex gap-2 mt-6 flex-wrap items-center">
				<span className="text-sm text-neutral-500">Experimente:</span>
				{examples.map((ex) => (
					<button
						key={ex.value}
						onClick={() => setInput(ex.value)}
						disabled={isSimulating}
						className={`px-4 py-1.5 text-sm rounded-lg transition disabled:opacity-50 font-mono ${
							ex.error
								? "bg-red-900/30 hover:bg-red-900/40 border border-red-800"
								: "bg-neutral-800 hover:bg-neutral-700"
						}`}>
						{ex.label}
					</button>
				))}
			</div>

			<div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
				<span className="text-sm text-neutral-500 whitespace-nowrap">
					Velocidade da simulação:
				</span>
				<div className="flex items-center gap-4 flex-1">
					<input
						type="range"
						min="300"
						max="2000"
						step="100"
						value={simulationSpeed}
						onChange={(e) => setSimulationSpeed(Number(e.target.value))}
						disabled={isSimulating}
						className="flex-1 max-w-xs disabled:opacity-50"
					/>
					<span className="text-sm text-neutral-400 font-mono min-w-[80px]">
						{simulationSpeed < 700
							? "Rápida"
							: simulationSpeed < 1300
							? "Normal"
							: "Lenta"}
					</span>
				</div>
			</div>
		</div>
	);
};
