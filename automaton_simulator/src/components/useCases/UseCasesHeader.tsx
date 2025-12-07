import React from "react";

interface UseCasesHeaderProps {
	simulationSpeed: number;
	setSimulationSpeed: (value: number) => void;
}

export const UseCasesHeader: React.FC<UseCasesHeaderProps> = ({
	simulationSpeed,
	setSimulationSpeed,
}) => {
	return (
		<>
			<div className="bg-gradient-to-r from-purple-950/50 to-blue-950/50 border border-purple-900/50 rounded-2xl p-6 mb-6">
				<h2 className="text-2xl font-light mb-2 text-purple-100">
					3.3 Casos de Uso Práticos de LSC
				</h2>
				<p className="text-neutral-300 text-sm leading-relaxed">
					Aplicações reais onde{" "}
					<strong>Linguagens Sensíveis ao Contexto</strong> são essenciais. LSC
					usa <strong>fita finita</strong> (LBA = MT limitada) para resolver
					problemas que exigem múltiplas passadas e memória contextual.
				</p>
			</div>

			<div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 bg-neutral-900 border border-neutral-800 rounded-xl p-4">
				<span className="text-sm text-neutral-500 whitespace-nowrap">
					Velocidade das simulações:
				</span>
				<div className="flex items-center gap-4 flex-1">
					<input
						type="range"
						min="300"
						max="2000"
						step="100"
						value={simulationSpeed}
						onChange={(e) => setSimulationSpeed(Number(e.target.value))}
						className="flex-1 max-w-xs"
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
		</>
	);
};
