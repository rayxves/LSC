import React from "react";
import type { HistoryEntry } from "../../types/types";

interface HistoryTableProps {
	history: HistoryEntry[];
}

export const HistoryTable: React.FC<HistoryTableProps> = ({ history }) => {
	if (history.length === 0) return null;

	return (
		<div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
			<h3 className="text-xl font-light mb-4">Histórico de Execução</h3>
			<div className="overflow-x-auto">
				<table className="w-full text-sm">
					<thead>
						<tr className="border-b border-neutral-700">
							<th className="text-left py-2 px-3 text-neutral-400">Passo</th>
							<th className="text-left py-2 px-3 text-neutral-400">Estado</th>
							<th className="text-left py-2 px-3 text-neutral-400">Posição</th>
							<th className="text-left py-2 px-3 text-neutral-400">Símbolo</th>
							<th className="text-left py-2 px-3 text-neutral-400">Ação</th>
							<th className="text-left py-2 px-3 text-neutral-400 font-mono">
								Fita
							</th>
						</tr>
					</thead>
					<tbody className="font-mono text-xs">
						{history.map((entry, i) => (
							<tr
								key={i}
								className={`border-b border-neutral-800 ${
									i === history.length - 1 ? "bg-blue-900/10" : ""
								}`}>
								<td className="py-2 px-3 text-neutral-300">{entry.step}</td>
								<td className="py-2 px-3 text-blue-400">{entry.state}</td>
								<td className="py-2 px-3 text-amber-400">{entry.headPos}</td>
								<td className="py-2 px-3 text-neutral-300">{entry.symbol}</td>
								<td className="py-2 px-3 text-neutral-400 text-xs">
									{entry.action}
								</td>
								<td className="py-2 px-3 text-neutral-500">{entry.tape}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
};
