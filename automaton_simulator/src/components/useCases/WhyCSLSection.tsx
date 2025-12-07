import React from "react";
import { Info } from "lucide-react";

export const WhyCSLSection: React.FC = () => {
	return (
		<div className="bg-gradient-to-br from-purple-950/30 to-blue-950/30 border-2 border-purple-900/50 rounded-2xl p-8 mt-6">
			<h3 className="text-2xl font-light mb-6 flex items-center gap-3">
				<Info
					size={28}
					className="text-purple-400"
				/>
				Por que LSC é necessária nessas aplicações?
			</h3>

			<div className="grid md:grid-cols-3 gap-6">
				<div className="bg-neutral-900/50 border border-neutral-700 rounded-xl p-5">
					<h4 className="font-semibold text-emerald-300 mb-3">
						Múltiplas Passadas
					</h4>
					<p className="text-sm text-neutral-300 leading-relaxed">
						LSC pode processar a entrada várias vezes. Essencial quando a
						análise requer informação de toda a entrada antes de tomar decisões
						(ex: tabela de símbolos).
					</p>
				</div>

				<div className="bg-neutral-900/50 border border-neutral-700 rounded-xl p-5">
					<h4 className="font-semibold text-blue-300 mb-3">
						Marcação Contextual
					</h4>
					<p className="text-sm text-neutral-300 leading-relaxed">
						LSC pode marcar símbolos na fita para lembrar o que já foi
						processado. Permite manter estado e contexto ao longo de múltiplas
						passadas.
					</p>
				</div>

				<div className="bg-neutral-900/50 border border-neutral-700 rounded-xl p-5">
					<h4 className="font-semibold text-purple-300 mb-3">
						Acesso Não-Linear
					</h4>
					<p className="text-sm text-neutral-300 leading-relaxed">
						LSC pode voltar e reler qualquer posição da fita. Crucial para
						validar dependências não-locais (declaração antes do uso, pares
						correspondentes distantes).
					</p>
				</div>
			</div>

			<div className="mt-6 bg-blue-950/30 border border-blue-800 rounded-xl p-5">
				<h4 className="font-semibold text-blue-300 mb-3">
					LSC = LBA = MT com Fita Finita
				</h4>
				<p className="text-sm text-blue-100 leading-relaxed">
					Todas essas aplicações usam{" "}
					<strong>Autômatos Limitados Lineares (LBA)</strong>, que são Máquinas
					de Turing restritas a uma fita do <strong>tamanho da entrada</strong>.
					Isso distingue LSC de linguagens recursivamente enumeráveis (que usam
					MT com fita infinita). A fita finita é suficiente para manter
					contexto, mas limitada o bastante para ser decidível.
				</p>
			</div>
		</div>
	);
};
