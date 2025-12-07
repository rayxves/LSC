import React from "react";
import { Play, RotateCcw } from "lucide-react";

interface TuringControlsProps {
	input: string;
	setInput: (value: string) => void;
	running: boolean;
	onExecute: () => void;
	onReset: () => void;
	simulationSpeed: number;
	setSimulationSpeed: (value: number) => void;
}

export const TuringControls: React.FC<TuringControlsProps> = ({
	input,
	setInput,
	running,
	onExecute,
	onReset,
	simulationSpeed,
	setSimulationSpeed,
}) => {
	const examples = ["abc", "aabbcc", "aaabbbccc", "aabbccc", "aaabbc"];

	return (
		<div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 shadow-2xl">
			<div className="flex flex-col md:flex-row gap-6 items-end">
				<div className="flex-1">
					<label className="block text-sm font-medium text-neutral-400 mb-3">
						Cadeia de entrada para Máquina de Turing
					</label>
					<input
						type="text"
						value={input}
						onChange={(e) => setInput(e.target.value.toLowerCase())}
						disabled={running}
						className="w-full px-5 py-4 bg-neutral-950 border border-neutral-700 rounded-xl text-xl font-mono focus:border-neutral-500 focus:outline-none transition disabled:opacity-50"
						placeholder="aabbcc"
					/>
				</div>

				<div className="flex gap-3">
					<button
						onClick={onExecute}
						disabled={running}
						className="px-8 py-4 bg-neutral-100 text-neutral-950 rounded-xl font-medium hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2">
						<Play size={20} />
						Executar MT
					</button>
					<button
						onClick={onReset}
						disabled={running}
						className="px-8 py-4 bg-neutral-800 text-neutral-100 rounded-xl font-medium hover:bg-neutral-700 disabled:opacity-50 transition flex items-center gap-2">
						<RotateCcw size={20} />
						Limpar
					</button>
				</div>
			</div>

			<div className="flex gap-2 mt-6 flex-wrap items-center">
				<span className="text-sm text-neutral-500">Exemplos:</span>
				{examples.map((ex) => (
					<button
						key={ex}
						onClick={() => setInput(ex)}
						disabled={running}
						className="px-4 py-1.5 text-sm bg-neutral-800 hover:bg-neutral-700 rounded-lg transition disabled:opacity-50 font-mono">
						{ex}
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
						disabled={running}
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
