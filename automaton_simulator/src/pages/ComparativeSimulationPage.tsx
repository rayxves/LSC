import React, { useState } from "react";
import {
	SimulationControls,
	LCSimulation,
	LSCSimulation,
	TheoreticalExplanation,
} from "../components/comparativeSimulation";
import type {
	TapeCell,
	CharCounts,
	SimulationStatus,
	SimulationPhase,
} from "../types/types";

export const ComparativeSimulationPage: React.FC = () => {
	const [input, setInput] = useState("aaabbbccc");
	const [isSimulating, setIsSimulating] = useState(false);
	const [currentPhase, setCurrentPhase] = useState<SimulationPhase>("idle");

	const [lcStep, setLcStep] = useState(0);
	const [lcStack, setLcStack] = useState<string[]>([]);
	const [lcStatus, setLcStatus] = useState<SimulationStatus>("idle");
	const [lcMessage, setLcMessage] = useState("Aguardando simulação...");

	const [lscTape, setLscTape] = useState<TapeCell[]>([]);
	const [lscHead, setLscHead] = useState(0);
	const [lscStatus, setLscStatus] = useState<SimulationStatus>("idle");
	const [lscMessage, setLscMessage] = useState("Aguardando simulação...");
	const [currentStep, setCurrentStep] = useState(0);
	const [stepDescription, setStepDescription] = useState("");

	const [simulationSpeed, setSimulationSpeed] = useState(1000);

	const reset = () => {
		setIsSimulating(false);
		setCurrentPhase("idle");
		setLcStep(0);
		setLcStack([]);
		setLscTape([]);
		setLscHead(0);
		setLcStatus("idle");
		setLscStatus("idle");
		setLcMessage("Aguardando simulação...");
		setLscMessage("Aguardando simulação...");
		setCurrentStep(0);
		setStepDescription("");
	};

	const validateInput = (str: string): boolean => {
		const regex = /^a+b+c+$/;
		return regex.test(str);
	};

	const countChars = (str: string): CharCounts => {
		const aCount = (str.match(/a/g) || []).length;
		const bCount = (str.match(/b/g) || []).length;
		const cCount = (str.match(/c/g) || []).length;
		return { aCount, bCount, cCount };
	};

	const simulateLC = async () => {
		setCurrentPhase("pda");
		const chars = input.split("");
		let stack: string[] = [];
		const { aCount, bCount, cCount } = countChars(input);

		setLcMessage(
			`🔍 Fase 1: LC empilhando ${aCount} símbolos 'a' na pilha LIFO`
		);
		for (let i = 0; i < chars.length && chars[i] === "a"; i++) {
			await new Promise((resolve) => setTimeout(resolve, simulationSpeed));
			stack.push("a");
			setLcStack([...stack]);
			setLcStep(i + 1);
		}

		await new Promise((resolve) => setTimeout(resolve, simulationSpeed));

		setLcMessage(
			`🔍 Fase 2: LC desempilhando para ${bCount} símbolos 'b' - PERDENDO INFORMAÇÃO!`
		);
		let bIndex = chars.indexOf("b");
		if (bIndex !== -1) {
			for (let i = bIndex; i < chars.length && chars[i] === "b"; i++) {
				await new Promise((resolve) => setTimeout(resolve, simulationSpeed));
				if (stack.length > 0) {
					stack.pop();
					setLcStack([...stack]);
					setLcStep(i + 1);
				}
			}
		}

		await new Promise((resolve) => setTimeout(resolve, simulationSpeed));

		setLcMessage(`🔍 Fase 3: LC tentando processar ${cCount} símbolos 'c'...`);
		await new Promise((resolve) => setTimeout(resolve, simulationSpeed * 1.5));

		if (stack.length === 0 && cCount > 0) {
			setLcStatus("error");
			setLcMessage(
				`❌ LIMITAÇÃO FUNDAMENTAL DE LC: Pilha vazia ao processar 'c'! ` +
					`LC perdeu a contagem de 'a's ao desempilhar para os 'b's. ` +
					`Com apenas UMA pilha LIFO, é IMPOSSÍVEL manter 3 contadores independentes. ` +
					`Esta é a PROVA matemática de que a^n b^n c^n ∉ LC! (Teorema de Chomsky)`
			);
		} else if (aCount === bCount && bCount === cCount && stack.length === 0) {
			setLcStatus("success");
			setLcMessage(
				`⚠️ ATENÇÃO: LC aceita APENAS por COINCIDÊNCIA! ` +
					`Com a=${aCount}, b=${bCount}, c=${cCount} iguais, a pilha fica vazia no momento "certo". ` +
					`Mas LC NÃO está realmente verificando 3 contadores - isso seria TEORICAMENTE IMPOSSÍVEL com 1 pilha! ` +
					`Teste com 'aabbc' para ver LC falhar.`
			);
		} else {
			setLcStatus("error");
			setLcMessage(
				`❌ LC REJEITA: Linguagens Livres de Contexto podem verificar apenas 2 contadores (a^n b^n) com sua pilha única LIFO. ` +
					`Verificar 3 ou mais contadores independentes (a^n b^n c^n) excede a CAPACIDADE TEÓRICA de LC! ` +
					`Isso é provado pelo Lema do Bombeamento para LC.`
			);
		}

		await new Promise((resolve) => setTimeout(resolve, simulationSpeed * 2));
	};

	const simulateLSC = async () => {
		setCurrentPhase("lba");
		setCurrentStep(0);

		const chars = input.split("");
		let tape: TapeCell[] = chars.map((c) => ({ char: c, marked: false }));
		setLscTape([...tape]);

		const { aCount, bCount, cCount } = countChars(input);

		setStepDescription(
			`✓ LSC VAI PROCESSAR a entrada marcando triplas (a,b,c). ` +
				`Com a=${aCount}, b=${bCount}, c=${cCount}, vamos ver o que acontece...`
		);
		await new Promise((resolve) => setTimeout(resolve, simulationSpeed * 1.5));

		const maxIterations = Math.min(aCount, bCount, cCount);

		for (let round = 0; round < maxIterations; round++) {
			setCurrentStep(round + 1);
			setLscMessage(
				`✓ Iteração ${round + 1}: LSC fazendo múltiplas passadas na fita - ` +
					`IMPOSSÍVEL para LC com pilha LIFO!`
			);
			setStepDescription(
				`Rodada ${round + 1}: Marcando 1 'a', 1 'b', 1 'c'. ` +
					`LSC mantém CONTEXTO através da FITA MARCADA - memória que LC não tem!`
			);
			await new Promise((resolve) => setTimeout(resolve, simulationSpeed));

			setStepDescription(
				`🔍 Procurando 'a' não marcado (LSC pode VOLTAR e RELER a fita)`
			);
			await new Promise((resolve) =>
				setTimeout(resolve, simulationSpeed * 0.5)
			);
			for (let i = 0; i < tape.length; i++) {
				setLscHead(i);
				await new Promise((resolve) =>
					setTimeout(resolve, simulationSpeed * 0.3)
				);
				if (tape[i].char === "a" && !tape[i].marked) {
					tape[i].marked = true;
					setLscTape([...tape]);
					setStepDescription(
						`✓ Marcou 'a' na posição ${i} - MEMÓRIA PERSISTENTE`
					);
					await new Promise((resolve) =>
						setTimeout(resolve, simulationSpeed * 0.5)
					);
					break;
				}
			}

			setStepDescription(`🔍 Procurando 'b' não marcado (ACESSO NÃO-LINEAR)`);
			await new Promise((resolve) =>
				setTimeout(resolve, simulationSpeed * 0.5)
			);
			for (let i = 0; i < tape.length; i++) {
				setLscHead(i);
				await new Promise((resolve) =>
					setTimeout(resolve, simulationSpeed * 0.3)
				);
				if (tape[i].char === "b" && !tape[i].marked) {
					tape[i].marked = true;
					setLscTape([...tape]);
					setStepDescription(`✓ Marcou 'b' na posição ${i}`);
					await new Promise((resolve) =>
						setTimeout(resolve, simulationSpeed * 0.5)
					);
					break;
				}
			}

			setStepDescription(`🔍 Procurando 'c' não marcado`);
			await new Promise((resolve) =>
				setTimeout(resolve, simulationSpeed * 0.5)
			);
			for (let i = 0; i < tape.length; i++) {
				setLscHead(i);
				await new Promise((resolve) =>
					setTimeout(resolve, simulationSpeed * 0.3)
				);
				if (tape[i].char === "c" && !tape[i].marked) {
					tape[i].marked = true;
					setLscTape([...tape]);
					setStepDescription(
						`✓ Marcou 'c' na posição ${i}. Tripla ${round + 1} VALIDADA!`
					);
					await new Promise((resolve) =>
						setTimeout(resolve, simulationSpeed * 0.5)
					);
					break;
				}
			}

			setStepDescription(
				`✅ Tripla ${round + 1} completa! ${
					maxIterations - round - 1
				} restante(s). ` +
					`LSC mantém estado entre iterações - impossível para LC!`
			);
			await new Promise((resolve) => setTimeout(resolve, simulationSpeed));
		}

		setLscHead(-1);

		const unmarkedCount = tape.filter((cell) => !cell.marked).length;
		const unmarkedChars = tape
			.filter((cell) => !cell.marked)
			.map((cell) => cell.char)
			.join("");

		if (unmarkedCount === 0 && aCount === bCount && bCount === cCount) {
			setLscStatus("success");
			setLscMessage(
				`✅ LSC ACEITA COM SUCESSO! Validou todas as ${maxIterations} triplas (a,b,c). ` +
					`LSC TRANSCENDE as limitações de LC através de: ` +
					`(1) Acesso bidirecional à fita, (2) Marcação de símbolos (memória contextual), ` +
					`(3) Múltiplas passadas. Isso prova que LSC ⊃ LC (LSC é estritamente mais poderosa)!`
			);
			setStepDescription(
				`🎉 Demonstração completa! LSC consegue verificar a^n b^n c^n, algo que é ` +
					`MATEMATICAMENTE IMPOSSÍVEL para LC!`
			);
		} else {
			setLscStatus("error");
			setLscMessage(
				`❌ LSC REJEITA: Após processar ${maxIterations} tripla(s), sobraram ${unmarkedCount} símbolo(s) ` +
					`não marcados: "${unmarkedChars}". LSC detectou que a=${aCount}, b=${bCount}, c=${cCount} são inconsistentes. ` +
					`O processo de marcação MOSTRA exatamente onde está o problema!`
			);
			setStepDescription(
				`LSC processou completamente a entrada. Símbolos não marcados provam que a entrada não pertence a a^n b^n c^n. ` +
					`Este processo visual demonstra o PODER de LSC através da fita finita com marcação!`
			);
		}
	};

	const startSimulation = async () => {
		if (!validateInput(input)) {
			alert(
				"Entrada inválida. Use apenas a, b, c em sequência (ex: aaabbbccc)"
			);
			return;
		}

		reset();
		setIsSimulating(true);
		await simulateLC();
		await simulateLSC();
		setIsSimulating(false);
		setCurrentPhase("idle");
	};

	return (
		<>
			<div className="bg-gradient-to-r from-blue-950/50 to-purple-950/50 border border-blue-900/50 rounded-2xl p-6 mb-6">
				<h2 className="text-2xl font-light mb-2 text-blue-100">
					3.1 Identificar as Limitações das Linguagens Livres de Contexto
				</h2>
				<p className="text-neutral-300 text-sm leading-relaxed">
					Demonstração visual e interativa: Por que{" "}
					<strong className="text-red-300">LC (Livre de Contexto)</strong> NÃO
					consegue reconhecer L = {"{"} a<sup>n</sup> b<sup>n</sup> c
					<sup>n</sup> | n ≥ 1 {"}"} mas{" "}
					<strong className="text-emerald-300">
						LSC (Sensível ao Contexto)
					</strong>{" "}
					consegue
				</p>
			</div>

			<SimulationControls
				input={input}
				setInput={setInput}
				isSimulating={isSimulating}
				onStart={startSimulation}
				onReset={reset}
				simulationSpeed={simulationSpeed}
				setSimulationSpeed={setSimulationSpeed}
			/>

			<div className="grid lg:grid-cols-2 gap-6">
				<LCSimulation
					stack={lcStack}
					step={lcStep}
					status={lcStatus}
					message={lcMessage}
				/>

				<LSCSimulation
					tape={lscTape}
					head={lscHead}
					currentStep={currentStep}
					status={lscStatus}
					message={lscMessage}
					stepDescription={stepDescription}
					isRunning={currentPhase === "lba"}
				/>
			</div>

			<TheoreticalExplanation />
		</>
	);
};
