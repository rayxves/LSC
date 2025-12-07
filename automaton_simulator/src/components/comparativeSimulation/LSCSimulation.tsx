import React from "react";
import { CheckCircle2 } from "lucide-react";
import { StatusMessage } from "../StatusMessage";
import { StepDescription } from "../StepDescription";
import type { TapeCell, SimulationStatus } from "../../types/types";

interface LSCSimulationProps {
	tape: TapeCell[];
	head: number;
	currentStep: number;
	status: SimulationStatus;
	message: string;
	stepDescription: string;
	isRunning: boolean;
}

export const LSCSimulation: React.FC<LSCSimulationProps> = ({
	tape,
	head,
	currentStep,
	status,
	message,
	stepDescription,
	isRunning,
}) => {
	return (
		<div className="bg-neutral-900 border-2 border-emerald-900/50 rounded-2xl p-8">
			<h3 className="text-2xl font-light mb-4 flex items-center gap-2 flex-wrap">
				<span className="text-neutral-100">
					Linguagem Sensível ao Contexto (LSC)
				</span>
				<span className="text-xs bg-emerald-900/30 text-emerald-300 px-3 py-1.5 rounded-lg border border-emerald-700 flex items-center gap-1.5 font-medium">
					<CheckCircle2 size={14} />
					PODEROSA
				</span>
			</h3>

			<div className="mb-4 bg-emerald-950/20 border border-emerald-900/50 rounded-xl p-3">
				<p className="text-xs text-emerald-200 font-medium">
					✓ Reconhecida por: Autômato Limitado Linear (LBA) - Fita com marcação
					e acesso bidirecional
				</p>
			</div>

			<div className="mb-6 space-y-4">
				<div>
					<p className="text-xs text-neutral-400 mb-2 uppercase tracking-wider font-medium">
						Fita Bidirecional - ACESSA qualquer posição e MARCA símbolos
					</p>
					<div className="flex gap-1 flex-wrap min-h-[80px] bg-neutral-950 border-2 border-neutral-700 rounded-lg p-4">
						{tape.length === 0 && (
							<div className="flex flex-col items-center justify-center w-full text-neutral-600 py-4">
								<CheckCircle2
									size={32}
									className="mb-2 text-emerald-600"
								/>
								<p className="text-sm font-medium">Aguardando entrada...</p>
							</div>
						)}
						{tape.map((cell, i) => (
							<div
								key={i}
								className={`w-14 h-14 flex items-center justify-center font-mono text-lg rounded-lg border-2 transition-all relative ${
									cell.marked
										? "bg-emerald-900/40 border-emerald-500 text-emerald-200"
										: "bg-neutral-800 border-neutral-600 text-neutral-300"
								} ${i === head ? "ring-4 ring-amber-400 scale-110" : ""}`}>
								<span className="font-bold">{cell.char}</span>
								{cell.marked && (
									<span className="absolute -top-1 -right-1 text-xs bg-emerald-500 text-white rounded-full w-5 h-5 flex items-center justify-center font-bold">
										✓
									</span>
								)}
							</div>
						))}
					</div>
				</div>

				<div className="bg-neutral-950 border border-neutral-800 rounded-lg p-3 space-y-2">
					<div className="flex items-center justify-between text-sm">
						<span className="text-neutral-400">
							Iteração (passada na fita):
						</span>
						<span className="font-mono text-emerald-300 text-lg font-bold">
							{currentStep}
						</span>
					</div>
					<div className="flex items-center justify-between text-sm">
						<span className="text-neutral-400">Posição da cabeça:</span>
						<span className="font-mono text-amber-300 text-lg font-bold">
							{head >= 0 ? head : "-"}
						</span>
					</div>
				</div>
			</div>

			<StatusMessage
				status={status}
				message={message}
			/>
			<StepDescription
				description={stepDescription}
				isRunning={isRunning}
			/>
		</div>
	);
};
