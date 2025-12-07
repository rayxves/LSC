import React from "react";
import { Info } from "lucide-react";

export const TuringHowItWorks: React.FC = () => {
	return (
		<div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
			<h3 className="text-2xl font-light mb-6 flex items-center gap-3">
				<Info
					size={24}
					className="text-neutral-500"
				/>
				Como a Máquina de Turing Funciona
			</h3>
			<div className="grid md:grid-cols-2 gap-6">
				<div className="space-y-3">
					<h4 className="font-medium text-blue-400">Funcionamento</h4>
					<ul className="text-sm text-neutral-400 space-y-2 leading-relaxed">
						<li>→ Fita infinita com símbolos que podem ser lidos e escritos</li>
						<li>
							→ Cabeça de leitura/escrita que se move para esquerda ou direita
						</li>
						<li>→ Estados finitos que controlam o comportamento</li>
						<li>
							→ Função de transição: (estado, símbolo) → (novo_estado, escreve,
							move)
						</li>
					</ul>
				</div>
				<div className="space-y-3">
					<h4 className="font-medium text-emerald-400">
						Algoritmo para a^n b^n c^n
					</h4>
					<ul className="text-sm text-neutral-400 space-y-2 leading-relaxed">
						<li>→ Marca um 'a' como X, procura e marca um 'b' como Y</li>
						<li>→ Procura e marca um 'c' como Z, formando uma tripla</li>
						<li>→ Volta ao início e repete até não ter mais 'a's</li>
						<li>→ Verifica se sobraram 'b's ou 'c's não marcados</li>
						<li>→ Aceita se todos foram marcados em triplas perfeitas</li>
						<li className="text-emerald-300 font-medium">
							→ Este algoritmo NÃO expande a fita → é um LBA → reconhece LSC!
						</li>
					</ul>
				</div>
			</div>
		</div>
	);
};
