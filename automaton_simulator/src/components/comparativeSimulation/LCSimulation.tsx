import React from "react";
import { AlertTriangle } from "lucide-react";
import { StatusMessage } from "../StatusMessage";
import type { SimulationStatus } from "../../types/types";

interface LCSimulationProps {
	stack: string[];
	step: number;
	status: SimulationStatus;
	message: string;
}

export const LCSimulation: React.FC<LCSimulationProps> = ({
	stack,
	step,
	status,
	message,
}) => {
	return (
		<div className="bg-neutral-900 border-2 border-red-900/50 rounded-2xl p-8">
			<h3 className="text-2xl font-light mb-4 flex items-center gap-2 flex-wrap">
				<span className="text-neutral-100">
					Linguagem Livre de Contexto (LC)
				</span>
				<span className="text-xs bg-red-900/30 text-red-300 px-3 py-1.5 rounded-lg border border-red-700 flex items-center gap-1.5 font-medium">
					<AlertTriangle size={14} />
					LIMITADA
				</span>
			</h3>

			<div className="mb-4 bg-red-950/20 border border-red-900/50 rounded-xl p-3">
				<p className="text-xs text-red-200 font-medium">
					⚠️ Reconhecida por: Autômato de Pilha com 1 pilha LIFO (Last In, First
					Out)
				</p>
			</div>

			<div className="mb-6 space-y-4">
				<div>
					<p className="text-xs text-neutral-400 mb-2 uppercase tracking-wider font-medium">
						Pilha LIFO - Só acessa o topo (PERDE informação ao desempilhar)
					</p>
					<div className="flex flex-col-reverse gap-1 min-h-[200px] bg-neutral-950 border-2 border-neutral-700 rounded-lg p-4">
						{stack.length === 0 && (
							<div className="flex flex-col items-center justify-center h-full text-neutral-600">
								<AlertTriangle
									size={32}
									className="mb-2 text-red-600"
								/>
								<p className="text-sm font-medium">Pilha vazia</p>
								<p className="text-xs">Informação perdida!</p>
							</div>
						)}
						{stack.map((item, i) => (
							<div
								key={i}
								className="px-4 py-2 bg-red-900/30 border-2 border-red-700 rounded-lg text-center font-mono text-lg text-red-200 font-bold animate-in">
								{item}
							</div>
						))}
					</div>
				</div>

				<div className="bg-neutral-950 border border-neutral-800 rounded-lg p-3">
					<div className="flex items-center justify-between text-sm">
						<span className="text-neutral-400">Símbolos processados:</span>
						<span className="font-mono text-neutral-200 text-lg font-bold">
							{step}
						</span>
					</div>
				</div>
			</div>

			<StatusMessage
				status={status}
				message={message}
			/>
		</div>
	);
};
