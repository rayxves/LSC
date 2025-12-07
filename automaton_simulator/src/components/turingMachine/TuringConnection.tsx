import React from "react";
import { Info } from "lucide-react";

export const TuringConnection: React.FC = () => {
	return (
		<div className="bg-gradient-to-br from-purple-950/30 to-blue-950/30 border-2 border-purple-900/50 rounded-2xl p-8">
			<h3 className="text-2xl font-light mb-6 flex items-center gap-3">
				<Info
					size={28}
					className="text-purple-400"
				/>
				<span className="text-purple-100">
					🔗 Relação entre Máquina de Turing e LSC
				</span>
			</h3>

			<div className="bg-purple-950/20 border border-purple-800 rounded-xl p-5 mb-6">
				<p className="text-purple-100 leading-relaxed">
					<strong className="text-purple-300">
						Linguagens Sensíveis ao Contexto
					</strong>{" "}
					são reconhecidas por{" "}
					<strong className="text-emerald-300">
						Autômatos Limitados Lineares (LBA)
					</strong>
					, que são{" "}
					<strong className="text-blue-300">
						Máquinas de Turing RESTRITAS
					</strong>{" "}
					ao tamanho da entrada. Esta MT simula um LBA ao trabalhar apenas com a
					fita de entrada!
				</p>
			</div>

			<div className="grid md:grid-cols-2 gap-6 mb-6">
				<div className="space-y-4">
					<h4 className="font-semibold text-emerald-400 text-lg">
						LSC = MT Limitada (LBA)
					</h4>
					<ul className="text-sm text-neutral-200 space-y-3 leading-relaxed">
						<li className="flex gap-3">
							<span className="text-emerald-400">→</span>
							<div>
								<strong className="text-emerald-300">
									LBA (Linear Bounded Automaton):
								</strong>{" "}
								Máquina de Turing cuja fita é limitada ao tamanho da entrada (n
								símbolos).
							</div>
						</li>
						<li className="flex gap-3">
							<span className="text-emerald-400">→</span>
							<div>
								<strong className="text-emerald-300">
									Restrição espacial:
								</strong>{" "}
								Não pode usar fita além do comprimento da entrada original.
							</div>
						</li>
						<li className="flex gap-3">
							<span className="text-emerald-400">→</span>
							<div>
								<strong className="text-emerald-300">Resultado teórico:</strong>{" "}
								LBA reconhece EXATAMENTE as Linguagens Sensíveis ao Contexto
								(LSC).
							</div>
						</li>
						<li className="flex gap-3">
							<span className="text-emerald-400">→</span>
							<div>
								<strong className="text-emerald-300">Esta simulação:</strong> A
								MT acima trabalha apenas com os símbolos de entrada (a,b,c) sem
								expandir a fita → comporta-se como LBA!
							</div>
						</li>
					</ul>
				</div>

				<div className="space-y-4">
					<h4 className="font-semibold text-blue-400 text-lg">
						MT Completa vs LBA
					</h4>
					<ul className="text-sm text-neutral-200 space-y-3 leading-relaxed">
						<li className="flex gap-3">
							<span className="text-blue-400">→</span>
							<div>
								<strong className="text-blue-300">MT completa:</strong> Fita
								INFINITA → pode usar memória ilimitada para computação.
							</div>
						</li>
						<li className="flex gap-3">
							<span className="text-blue-400">→</span>
							<div>
								<strong className="text-blue-300">Poder computacional:</strong>{" "}
								MT reconhece Linguagens Recursivamente Enumeráveis (Tipo 0 de
								Chomsky).
							</div>
						</li>
						<li className="flex gap-3">
							<span className="text-blue-400">→</span>
							<div>
								<strong className="text-blue-300">Hierarquia:</strong> LSC ⊂
								Recursivamente Enumeráveis (LBA é caso especial de MT).
							</div>
						</li>
						<li className="flex gap-3">
							<span className="text-blue-400">→</span>
							<div>
								<strong className="text-blue-300">Exemplo:</strong> MT pode
								resolver o Problema da Parada para si mesma (indecidível para
								LSC).
							</div>
						</li>
					</ul>
				</div>
			</div>

			<div className="bg-neutral-900/50 border border-neutral-700 rounded-xl p-6">
				<h4 className="font-semibold text-amber-400 mb-4 text-lg">
					Hierarquia de Poder Computacional
				</h4>
				<div className="flex flex-col gap-3">
					<div className="flex items-center gap-4">
						<div className="w-24 text-right text-sm text-neutral-500">
							Tipo 3:
						</div>
						<div className="flex-1 bg-neutral-800 rounded-lg p-3 border border-neutral-700">
							<span className="text-neutral-300">Linguagens Regulares</span>
							<span className="text-xs text-neutral-500 ml-2">
								(Autômatos Finitos)
							</span>
						</div>
					</div>
					<div className="text-center text-neutral-600">⊂</div>
					<div className="flex items-center gap-4">
						<div className="w-24 text-right text-sm text-neutral-500">
							Tipo 2:
						</div>
						<div className="flex-1 bg-red-900/20 border-2 border-red-800 rounded-lg p-3">
							<span className="text-red-300 font-medium">
								Linguagens Livres de Contexto (LC)
							</span>
							<span className="text-xs text-red-400 ml-2">
								(Autômato de Pilha)
							</span>
						</div>
					</div>
					<div className="text-center text-neutral-600">⊂</div>
					<div className="flex items-center gap-4">
						<div className="w-24 text-right text-sm text-neutral-500">
							Tipo 1:
						</div>
						<div className="flex-1 bg-emerald-900/20 border-2 border-emerald-700 rounded-lg p-3">
							<span className="text-emerald-300 font-bold">
								Linguagens Sensíveis ao Contexto (LSC)
							</span>
							<span className="text-xs text-emerald-400 ml-2">
								(LBA / MT Limitada) ← VOCÊ ESTÁ AQUI
							</span>
						</div>
					</div>
					<div className="text-center text-neutral-600">⊂</div>
					<div className="flex items-center gap-4">
						<div className="w-24 text-right text-sm text-neutral-500">
							Tipo 0:
						</div>
						<div className="flex-1 bg-purple-900/20 border-2 border-purple-800 rounded-lg p-3">
							<span className="text-purple-300 font-medium">
								Recursivamente Enumeráveis
							</span>
							<span className="text-xs text-purple-400 ml-2">
								(Máquina de Turing Completa)
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
