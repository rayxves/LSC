import React from "react";
import { Play, Code } from "lucide-react";
import { StatusMessage } from "../StatusMessage";
import type { TapeCell, SimulationStatus } from "../../types/types";

interface SyntaxValidationCaseProps {
	input: string;
	setInput: (value: string) => void;
	simulating: boolean;
	tape: TapeCell[];
	head: number;
	status: SimulationStatus;
	message: string;
	step: string;
	onSimulate: () => void;
}

export const SyntaxValidationCase: React.FC<SyntaxValidationCaseProps> = ({
	input,
	setInput,
	simulating,
	tape,
	head,
	status,
	message,
	step,
	onSimulate,
}) => {
	const examples = [
		"()",
		"{}",
		"[]",
		"([])",
		"{[()]}",
		"{{[]}}",
		"({[",
		"[(])",
		"{[}]",
	];

	return (
		<div className="bg-blue-900/20 border-2 border-blue-700 rounded-2xl p-8 mb-6">
			<h3 className="text-2xl font-light mb-4 flex items-center gap-3">
				<Code
					size={28}
					className="text-blue-400"
				/>
				<span>Caso 2: Validação de Sintaxe</span>
			</h3>

			<div className="bg-blue-950/30 border border-blue-800 rounded-xl p-4 mb-6">
				<div className="space-y-2">
					<p className="text-blue-100 text-sm leading-relaxed">
						<strong>Aplicação:</strong> Verificar aninhamento correto de
						parênteses, colchetes e chaves.
					</p>
					<p className="text-blue-200 text-sm leading-relaxed">
						<strong>Por que LSC?</strong> Precisa{" "}
						<strong>voltar e reler</strong> símbolos para encontrar pares
						adjacentes. LSC marca pares validados e faz múltiplas passadas até
						validar tudo.
					</p>
				</div>
			</div>

			<div className="grid lg:grid-cols-2 gap-6">
				<div className="space-y-4">
					<div>
						<label className="block text-sm font-medium text-neutral-400 mb-2">
							Expressão com aninhamento
						</label>
						<input
							type="text"
							value={input}
							onChange={(e) => setInput(e.target.value)}
							disabled={simulating}
							className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl font-mono text-lg focus:border-neutral-500 focus:outline-none transition disabled:opacity-50"
							placeholder="{{[]}}"
						/>
					</div>

					<div className="flex gap-2 flex-wrap">
						<span className="text-xs text-neutral-500">Exemplos:</span>
						{examples.map((ex) => (
							<button
								key={ex}
								onClick={() => setInput(ex)}
								disabled={simulating}
								className="px-3 py-1.5 text-sm bg-neutral-800 hover:bg-neutral-700 rounded-lg transition disabled:opacity-50 font-mono">
								{ex}
							</button>
						))}
					</div>

					<button
						onClick={onSimulate}
						disabled={simulating}
						className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium disabled:opacity-50 transition flex items-center justify-center gap-2">
						<Play size={18} />
						Validar com LSC
					</button>

					<div className="bg-amber-950/20 border border-amber-800 rounded-xl p-4">
						<h4 className="font-medium text-amber-300 text-sm mb-2">
							Onde isso é usado?
						</h4>
						<ul className="text-xs text-amber-100 space-y-1">
							<li>→ Compiladores (validação sintática)</li>
							<li>→ IDEs (highlight de erros em tempo real)</li>
							<li>→ Parsers de JSON/XML</li>
							<li>→ Linters de código</li>
							<li>→ Editores de texto (VS Code, IntelliJ)</li>
						</ul>
					</div>
				</div>

				<div className="space-y-4">
					<div>
						<p className="text-xs text-neutral-500 mb-2 uppercase tracking-wider">
							Fita Finita da LSC (marcando pares validados)
						</p>
						<div className="flex gap-1 flex-wrap min-h-[80px] bg-neutral-950 border border-neutral-700 rounded-lg p-4">
							{tape.length === 0 && (
								<div className="text-center text-neutral-600 text-sm py-4 w-full">
									Aguardando validação...
								</div>
							)}
							{tape.map((cell, i) => (
								<div
									key={i}
									className={`w-14 h-14 flex items-center justify-center font-mono text-xl rounded-lg border-2 transition-all relative ${
										cell.marked
											? "bg-blue-900/40 border-blue-500 text-blue-200"
											: "bg-neutral-800 border-neutral-600 text-neutral-300"
									} ${i === head ? "ring-4 ring-amber-400 scale-110" : ""}`}>
									{cell.char}
									{cell.marked && (
										<span className="absolute -top-1 -right-1 text-xs bg-blue-500 rounded-full w-5 h-5 flex items-center justify-center font-bold">
											✓
										</span>
									)}
								</div>
							))}
						</div>
					</div>

					{step && (
						<div className="bg-neutral-950 border border-neutral-800 rounded-lg p-3">
							<p className="text-sm text-neutral-300 leading-relaxed">{step}</p>
						</div>
					)}

					<StatusMessage
						status={status}
						message={message}
					/>

					<div className="bg-blue-950/30 border border-blue-800 rounded-xl p-4">
						<h4 className="font-medium text-blue-300 text-sm mb-2">
							Como LSC resolve?
						</h4>
						<ul className="text-xs text-blue-100 space-y-1.5 leading-relaxed">
							<li>
								→ <strong>Múltiplas passadas:</strong> Cada iteração processa a
								fita completa
							</li>
							<li>
								→ <strong>Marcação:</strong> Pares adjacentes validados são
								marcados
							</li>
							<li>
								→ <strong>Fita finita:</strong> Tamanho = entrada (LBA)
							</li>
							<li>
								→ <strong>Repetição:</strong> Processa até não sobrar pares
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
};
