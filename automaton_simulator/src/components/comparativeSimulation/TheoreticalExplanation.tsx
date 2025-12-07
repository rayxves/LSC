import React from "react";
import { AlertTriangle, Info, CheckCircle2 } from "lucide-react";

export const TheoreticalExplanation: React.FC = () => {
	return (
		<>
			<div className="bg-gradient-to-br from-red-950/30 to-red-900/20 border-2 border-red-900/50 rounded-2xl p-8">
				<h3 className="text-2xl font-light mb-6 flex items-center gap-3">
					<AlertTriangle
						size={28}
						className="text-red-400"
					/>
					<span className="text-red-100">
						3.1 Por que LC NÃO reconhece a<sup>n</sup> b<sup>n</sup> c
						<sup>n</sup>?
					</span>
				</h3>

				<div className="grid md:grid-cols-2 gap-6">
					<div className="space-y-4">
						<h4 className="font-semibold text-red-300 text-lg">
							Limitações Fundamentais de LC
						</h4>
						<ul className="text-sm text-neutral-200 space-y-3 leading-relaxed">
							<li className="flex gap-3">
								<span className="text-red-400 font-bold">1.</span>
								<div>
									<strong className="text-red-300">Lema do Bombeamento:</strong>{" "}
									LC pode "bombear" (repetir) substrings, mas não consegue
									manter 3 contadores independentes simultaneamente.
								</div>
							</li>
							<li className="flex gap-3">
								<span className="text-red-400 font-bold">2.</span>
								<div>
									<strong className="text-red-300">Pilha LIFO única:</strong> Ao
									desempilhar os 'a's para contar os 'b's, LC{" "}
									<strong>perde irremediavelmente</strong> a informação sobre
									quantos 'a's havia originalmente.
								</div>
							</li>
							<li className="flex gap-3">
								<span className="text-red-400 font-bold">3.</span>
								<div>
									<strong className="text-red-300">
										Sem memória persistente:
									</strong>{" "}
									LC não pode voltar e verificar símbolos já processados. Uma
									vez que um símbolo é consumido, sua informação se perde.
								</div>
							</li>
							<li className="flex gap-3">
								<span className="text-red-400 font-bold">4.</span>
								<div>
									<strong className="text-red-300">Teorema de Chomsky:</strong>{" "}
									Prova matemática rigorosa de que L = {"{"}a<sup>n</sup> b
									<sup>n</sup> c<sup>n</sup> | n ≥ 1 {"}"} ∉ LC
								</div>
							</li>
						</ul>
					</div>

					<div className="space-y-4">
						<h4 className="font-semibold text-emerald-300 text-lg">
							Como LSC Supera Essas Limitações
						</h4>
						<ul className="text-sm text-neutral-200 space-y-3 leading-relaxed">
							<li className="flex gap-3">
								<span className="text-emerald-400 font-bold">1.</span>
								<div>
									<strong className="text-emerald-300">
										Acesso bidirecional:
									</strong>{" "}
									LSC pode mover sua cabeça de leitura/escrita para QUALQUER
									posição da fita, permitindo reler símbolos já processados.
								</div>
							</li>
							<li className="flex gap-3">
								<span className="text-emerald-400 font-bold">2.</span>
								<div>
									<strong className="text-emerald-300">
										Marcação na fita:
									</strong>{" "}
									LSC pode
									<strong> modificar símbolos</strong> na fita (marcar como
									"processado"), criando memória contextual persistente.
								</div>
							</li>
							<li className="flex gap-3">
								<span className="text-emerald-400 font-bold">3.</span>
								<div>
									<strong className="text-emerald-300">
										Múltiplas passadas:
									</strong>{" "}
									LSC pode processar a entrada <strong>várias vezes</strong>,
									validando uma tripla (a,b,c) por vez até esgotar todos os
									símbolos.
								</div>
							</li>
							<li className="flex gap-3">
								<span className="text-emerald-400 font-bold">4.</span>
								<div>
									<strong className="text-emerald-300">
										Contadores ilimitados:
									</strong>{" "}
									Com essas capacidades, LSC pode verificar n contadores
									independentes (não apenas 3).
								</div>
							</li>
						</ul>
					</div>
				</div>

				<div className="mt-6 bg-blue-950/30 border border-blue-800/50 rounded-xl p-4">
					<h4 className="font-medium text-blue-300 mb-2 flex items-center gap-2">
						<Info size={18} />
						Conclusão Teórica
					</h4>
					<p className="text-sm text-blue-100 leading-relaxed">
						A simulação acima demonstra <strong>visualmente</strong> por que LC
						é <strong>teoricamente incapaz</strong> de reconhecer a<sup>n</sup>{" "}
						b<sup>n</sup> c<sup>n</sup>. Esta limitação fundamental define a
						fronteira entre LC (Tipo 2) e LSC (Tipo 1) na Hierarquia de Chomsky.
						LSC transcende LC exatamente porque pode manter{" "}
						<strong>contexto</strong> através da fita marcada - daí o nome
						"Sensível ao Contexto".
					</p>
				</div>
			</div>

			<div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
				<h3 className="text-2xl font-light mb-6 flex items-center gap-3">
					<Info
						size={24}
						className="text-blue-500"
					/>
					3.2 Propriedades Teóricas das LSC
				</h3>

				<div className="grid md:grid-cols-3 gap-4">
					<div className="bg-blue-950/20 border border-blue-800 rounded-xl p-5">
						<h4 className="font-semibold text-blue-400 mb-3 text-sm">
							Fechamento
						</h4>
						<ul className="text-xs text-neutral-300 space-y-1.5">
							<li className="flex items-center gap-2">
								<CheckCircle2
									size={14}
									className="text-blue-400"
								/>
								Interseção
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle2
									size={14}
									className="text-blue-400"
								/>
								Complemento
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle2
									size={14}
									className="text-blue-400"
								/>
								União
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle2
									size={14}
									className="text-blue-400"
								/>
								Concatenação
							</li>
							<li className="flex items-center gap-2">
								<CheckCircle2
									size={14}
									className="text-blue-400"
								/>
								Estrela de Kleene*
							</li>
						</ul>
						<p className="text-xs text-neutral-500 mt-3 italic">
							* LSC é fechada sob todas operações regulares
						</p>
					</div>

					<div className="bg-purple-950/20 border border-purple-800 rounded-xl p-5">
						<h4 className="font-semibold text-purple-400 mb-3 text-sm">
							Decidibilidade
						</h4>
						<ul className="text-xs text-neutral-300 space-y-1.5">
							<li className="flex items-center gap-2">
								<CheckCircle2
									size={14}
									className="text-emerald-400"
								/>
								<span>
									<strong>Palavra:</strong> DECIDÍVEL
								</span>
							</li>
							<li className="flex items-center gap-2">
								<AlertTriangle
									size={14}
									className="text-red-400"
								/>
								<span>
									<strong>Vazio:</strong> INDECIDÍVEL
								</span>
							</li>
							<li className="flex items-center gap-2">
								<AlertTriangle
									size={14}
									className="text-red-400"
								/>
								<span>
									<strong>Finitude:</strong> INDECIDÍVEL
								</span>
							</li>
							<li className="flex items-center gap-2">
								<Info
									size={14}
									className="text-amber-400"
								/>
								<span>
									<strong>Complexidade:</strong> PSPACE
								</span>
							</li>
						</ul>
						<p className="text-xs text-neutral-500 mt-3 italic">
							Problema da palavra é PSPACE-completo
						</p>
					</div>

					<div className="bg-emerald-950/20 border border-emerald-800 rounded-xl p-5">
						<h4 className="font-semibold text-emerald-400 mb-3 text-sm">
							Hierarquia de Chomsky
						</h4>
						<ul className="text-xs text-neutral-300 space-y-1.5">
							<li className="flex items-center gap-2">
								<span className="text-neutral-500">Tipo 3:</span>
								<span>Regulares ⊂</span>
							</li>
							<li className="flex items-center gap-2">
								<span className="text-neutral-500">Tipo 2:</span>
								<span className="text-red-300">LC ⊂</span>
							</li>
							<li className="flex items-center gap-2">
								<span className="text-neutral-500">Tipo 1:</span>
								<span className="text-emerald-300 font-bold">LSC ⊂</span>
							</li>
							<li className="flex items-center gap-2">
								<span className="text-neutral-500">Tipo 0:</span>
								<span>Rec. Enum.</span>
							</li>
						</ul>
						<p className="text-xs text-neutral-500 mt-3 italic">
							LSC = NSPACE(n) = DSPACE(n)
						</p>
					</div>
				</div>
			</div>
		</>
	);
};
