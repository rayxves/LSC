import React from "react";
import { Play, FileCheck } from "lucide-react";
import { StatusMessage } from "../StatusMessage";
import type { SimulationStatus } from "../../types/types";

interface SemanticAnalysisCaseProps {
	input: string;
	setInput: (value: string) => void;
	simulating: boolean;
	lines: any[];
	head: number;
	status: SimulationStatus;
	message: string;
	symbols: any[];
	errors: string[];
	step: string;
	onSimulate: () => void;
}

export const SemanticAnalysisCase: React.FC<SemanticAnalysisCaseProps> = ({
	input,
	setInput,
	simulating,
	lines,
	head,
	status,
	message,
	symbols,
	errors,
	step,
	onSimulate,
}) => {
	const examples = [
		"int x = 5;\nprint(x);",
		"int a = 10;\nint b = 20;\nprint(a);",
		"print(y);\nint y = 3;",
		"float x = 2.5;\nprint(z);",
	];

	return (
		<div className="bg-purple-900/20 border-2 border-purple-700 rounded-2xl p-8">
			<h3 className="text-2xl font-light mb-4 flex items-center gap-3">
				<FileCheck
					size={28}
					className="text-purple-400"
				/>
				<span>Caso 3: Análise Semântica de Código</span>
			</h3>

			<div className="bg-purple-950/30 border border-purple-800 rounded-xl p-4 mb-6">
				<div className="space-y-2">
					<p className="text-purple-100 text-sm leading-relaxed">
						<strong>Aplicação:</strong> Verificar se variáveis são declaradas
						ANTES de serem usadas.
					</p>
					<p className="text-purple-200 text-sm leading-relaxed">
						<strong>Por que LSC?</strong> Requer <strong>2 passadas</strong>:
						(1ª) construir tabela com TODAS as declarações e suas posições, (2ª)
						validar se cada uso tem declaração ANTERIOR. LSC mantém o código na
						fita finita e processa múltiplas vezes.
					</p>
				</div>
			</div>

			<div className="grid lg:grid-cols-2 gap-6">
				<div className="space-y-4">
					<div>
						<label className="block text-sm font-medium text-neutral-400 mb-2">
							Código fonte
						</label>
						<textarea
							value={input}
							onChange={(e) => setInput(e.target.value)}
							disabled={simulating}
							rows={5}
							className="w-full px-4 py-3 bg-neutral-950 border border-neutral-700 rounded-xl font-mono text-sm focus:border-neutral-500 focus:outline-none transition disabled:opacity-50 resize-none"
							placeholder="int x = 5;&#10;print(x);"
						/>
					</div>

					<div className="flex gap-2 flex-wrap">
						<span className="text-xs text-neutral-500">Exemplos:</span>
						{examples.map((ex, idx) => (
							<button
								key={idx}
								onClick={() => setInput(ex)}
								disabled={simulating}
								className="px-3 py-1.5 text-xs bg-neutral-800 hover:bg-neutral-700 rounded-lg transition disabled:opacity-50">
								Exemplo {idx + 1}
							</button>
						))}
					</div>

					<button
						onClick={onSimulate}
						disabled={simulating}
						className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium disabled:opacity-50 transition flex items-center justify-center gap-2">
						<Play size={18} />
						Analisar com LSC
					</button>

					<div className="bg-green-950/20 border border-green-800 rounded-xl p-4">
						<h4 className="font-medium text-green-300 text-sm mb-2">
							Onde isso é usado?
						</h4>
						<ul className="text-xs text-green-100 space-y-1">
							<li>→ Compiladores (fase de análise semântica)</li>
							<li>→ Interpretadores (Python, JavaScript)</li>
							<li>→ Ferramentas de análise estática (ESLint, Pylint)</li>
							<li>→ Type checkers (TypeScript, MyPy)</li>
						</ul>
					</div>
				</div>

				<div className="space-y-4">
					<div>
						<p className="text-xs text-neutral-500 mb-2 uppercase tracking-wider">
							Código sendo analisado
						</p>
						<div className="bg-neutral-950 border border-neutral-700 rounded-lg p-3 space-y-1 font-mono text-sm min-h-[150px]">
							{lines.length === 0 && (
								<div className="text-center text-neutral-600 py-8">
									Aguardando análise...
								</div>
							)}
							{lines.map((lineData, i) => (
								<div
									key={i}
									className={`px-2 py-1 rounded transition-all ${
										lineData.type === "declaration"
											? "bg-green-900/20 text-green-300"
											: lineData.type === "usage"
											? "bg-blue-900/20 text-blue-300"
											: lineData.type === "error"
											? "bg-red-900/30 text-red-300"
											: "text-neutral-400"
									} ${i === head ? "ring-2 ring-purple-500" : ""}`}>
									<span className="text-neutral-600 text-xs mr-2">
										{lineData.lineNum}:
									</span>
									{lineData.line}
									{lineData.error && (
										<div className="text-xs text-red-400 mt-1 ml-6">
											⚠ {lineData.error}
										</div>
									)}
								</div>
							))}
						</div>
					</div>

					{symbols.length > 0 && (
						<div className="bg-neutral-950 border border-neutral-800 rounded-lg p-4">
							<h4 className="font-medium text-purple-400 text-sm mb-3">
								Tabela de Símbolos (1ª passada)
							</h4>
							<table className="w-full text-sm">
								<thead>
									<tr className="border-b border-neutral-700">
										<th className="text-left py-1 text-neutral-500 text-xs">
											Variável
										</th>
										<th className="text-left py-1 text-neutral-500 text-xs">
											Tipo
										</th>
										<th className="text-left py-1 text-neutral-500 text-xs">
											Linha
										</th>
									</tr>
								</thead>
								<tbody className="font-mono text-xs">
									{symbols.map((s, i) => (
										<tr
											key={i}
											className="border-b border-neutral-800">
											<td className="py-1 text-neutral-300">{s.name}</td>
											<td className="py-1 text-green-400">{s.type}</td>
											<td className="py-1 text-neutral-400">{s.line}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}

					{errors.length > 0 && (
						<div className="bg-red-950/20 border border-red-900/50 rounded-lg p-4">
							<h4 className="font-medium text-red-400 text-sm mb-2">
								Erros Encontrados
							</h4>
							{errors.map((err, i) => (
								<div
									key={i}
									className="text-sm text-red-300">
									{err}
								</div>
							))}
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
