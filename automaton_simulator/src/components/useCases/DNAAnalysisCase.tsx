import React from "react";
import { Play, Dna } from "lucide-react";
import { StatusMessage } from "../StatusMessage";
import type { TapeCell, SimulationStatus } from "../../types/types";

interface DNAAnalysisCaseProps {
	input: string;
	setInput: (value: string) => void;
	simulating: boolean;
	tape: TapeCell[];
	head: number;
	status: SimulationStatus;
	message: string;
	result: any;
	step: string;
	onSimulate: () => void;
}

export const DNAAnalysisCase: React.FC<DNAAnalysisCaseProps> = ({
	input,
	setInput,
	simulating,
	tape,
	head,
	status,
	message,
	result,
	step,
	onSimulate,
}) => {
	const examples = [
		"ATGATGCCC",
		"ATGCGCGCGATG",
		"TTTATGAAAGGG",
		"CCCGGGAAATTT",
	];

	return (
		<div className="bg-emerald-900/20 border-2 border-emerald-700 rounded-2xl p-8 mb-6">
			<h3 className="text-2xl font-light mb-4 flex items-center gap-3">
				<Dna
					size={28}
					className="text-emerald-400"
				/>
				<span>Caso 1: Análise de Sequências Genéticas</span>
			</h3>

			<div className="bg-emerald-950/30 border border-emerald-800 rounded-xl p-4 mb-6">
				<div className="space-y-2">
					<p className="text-emerald-100 text-sm leading-relaxed">
						<strong>Aplicação:</strong> Identificar códons de início (ATG) e
						calcular conteúdo GC em DNA.
					</p>
					<p className="text-emerald-200 text-sm leading-relaxed">
						<strong>Por que LSC?</strong> Precisa fazer{" "}
						<strong>2 passadas</strong> na sequência: (1ª) identificar padrões
						ATG, (2ª) calcular estatísticas GC. LSC mantém toda a sequência na
						fita finita e pode reler símbolos.
					</p>
				</div>
			</div>

			<div className="grid lg:grid-cols-2 gap-6">
				<div className="space-y-4">
					<div>
						<label className="block text-sm font-medium text-neutral-400 mb-2">
							Sequência de DNA
						</label>
						<input
							type="text"
							value={input}
							onChange={(e) => setInput(e.target.value.toUpperCase())}
							disabled={simulating}
							className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl font-mono focus:border-neutral-500 focus:outline-none transition disabled:opacity-50"
							placeholder="ATGATGCCC"
						/>
					</div>

					<div className="flex gap-2 flex-wrap">
						<span className="text-xs text-neutral-500">Exemplos:</span>
						{examples.map((ex) => (
							<button
								key={ex}
								onClick={() => setInput(ex)}
								disabled={simulating}
								className="px-3 py-1.5 text-xs bg-neutral-800 hover:bg-neutral-700 rounded-lg transition disabled:opacity-50 font-mono">
								{ex}
							</button>
						))}
					</div>

					<button
						onClick={onSimulate}
						disabled={simulating}
						className="w-full px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-medium disabled:opacity-50 transition flex items-center justify-center gap-2">
						<Play size={18} />
						Analisar com LSC
					</button>

					<div className="bg-blue-950/20 border border-blue-800 rounded-xl p-4">
						<h4 className="font-medium text-blue-300 text-sm mb-2">
							Onde isso é usado?
						</h4>
						<ul className="text-xs text-blue-100 space-y-1">
							<li>→ Ferramentas de bioinformática (BLAST, FASTA)</li>
							<li>→ Anotação de genomas</li>
							<li>→ Identificação de genes codificadores</li>
							<li>→ Análise de regiões regulatórias</li>
						</ul>
					</div>
				</div>

				<div className="space-y-4">
					<div>
						<p className="text-xs text-neutral-500 mb-2 uppercase tracking-wider">
							Fita Finita da LSC
						</p>
						<div className="flex gap-1 flex-wrap bg-neutral-950 border border-neutral-700 rounded-lg p-3 min-h-[80px]">
							{tape.length === 0 && (
								<div className="text-center text-neutral-600 text-sm py-4 w-full">
									Aguardando análise...
								</div>
							)}
							{tape.map((cell, i) => (
								<div
									key={i}
									className={`w-8 h-8 flex items-center justify-center font-mono text-xs rounded border ${
										cell.type === "marked-a"
											? "bg-amber-900/30 border-amber-600 text-amber-300 font-bold"
											: cell.char === "G" || cell.char === "C"
											? "bg-blue-900/30 border-blue-600 text-blue-300"
											: "bg-neutral-800 border-neutral-600 text-neutral-400"
									} ${i === head ? "ring-2 ring-emerald-500 scale-110" : ""}`}>
									{cell.char}
								</div>
							))}
						</div>
					</div>

					{result && (
						<div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4 space-y-2">
							<h4 className="font-medium text-emerald-400 text-sm">
								Resultados
							</h4>
							<div className="grid grid-cols-2 gap-3 text-sm">
								<div>
									<span className="text-neutral-500">Códons ATG:</span>
									<span className="ml-2 font-mono text-emerald-300 font-bold">
										{result.startCodons}
									</span>
								</div>
								<div>
									<span className="text-neutral-500">Conteúdo GC:</span>
									<span className="ml-2 font-mono text-blue-300 font-bold">
										{result.gcPercentage}%
									</span>
								</div>
								<div>
									<span className="text-neutral-500">Tamanho:</span>
									<span className="ml-2 font-mono text-neutral-300">
										{result.length} bp
									</span>
								</div>
								<div>
									<span className="text-neutral-500">Tipo:</span>
									<span className="ml-2 font-mono text-purple-300">
										{result.type}
									</span>
								</div>
							</div>
						</div>
					)}

					{step && (
						<div className="bg-neutral-950 border border-neutral-800 rounded-lg p-3">
							<p className="text-sm text-neutral-300 leading-relaxed">{step}</p>
						</div>
					)}

					<StatusMessage
						status={status}
						message={message}
					/>
				</div>
			</div>
		</div>
	);
};
