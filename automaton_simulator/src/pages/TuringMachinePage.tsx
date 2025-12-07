import React, { useState } from "react";
import {
	TuringControls,
	TuringVisualization,
	TuringConnection,
	TuringHowItWorks,
} from "../components/turingMachine";
import type { TapeCell, HistoryEntry, SimulationStatus } from "../types/types";

export const TuringMachinePage: React.FC = () => {
	const [turingInput, setTuringInput] = useState("aabbcc");
	const [turingRunning, setTuringRunning] = useState(false);
	const [turingTape, setTuringTape] = useState<TapeCell[]>([]);
	const [turingHead, setTuringHead] = useState(0);
	const [turingState, setTuringState] = useState("q0");
	const [turingMessage, setTuringMessage] = useState("Aguardando execução...");
	const [turingStatus, setTuringStatus] = useState<SimulationStatus>("idle");
	const [turingHistory, setTuringHistory] = useState<HistoryEntry[]>([]);
	const [turingStep, setTuringStep] = useState(0);
	const [stepDescription, setStepDescription] = useState("");
	const [simulationSpeed, setSimulationSpeed] = useState(1000);

	const simulateTuringMachine = async () => {
		setTuringRunning(true);
		setTuringStatus("idle");
		setTuringState("q0");
		setTuringStep(0);
		setTuringHistory([]);

		const input = turingInput.trim();
		const tape: TapeCell[] = input
			.split("")
			.map((c) => ({ char: c, marked: false, type: "input" as const }));
		tape.push({ char: "_", marked: false, type: "blank" as const });
		setTuringTape([...tape]);
		setTuringHead(0);

		const history: HistoryEntry[] = [];
		let currentState = "q0";
		let headPos = 0;

		const addHistory = (state: string, action: string, symbol: string) => {
			const historyEntry: HistoryEntry = {
				step: history.length,
				state: state,
				headPos: headPos,
				action: action,
				symbol: symbol,
				tape: tape.map((c) => c.char).join(""),
			};
			history.push(historyEntry);
			setTuringHistory([...history]);
		};

		setTuringMessage("Iniciando Máquina de Turing para reconhecer a^n b^n c^n");
		setStepDescription(
			"Estado inicial q0: Vamos começar a marcar triplas (a, b, c)"
		);
		await new Promise((resolve) => setTimeout(resolve, simulationSpeed * 1.5));

		try {
			while (currentState !== "qaccept" && currentState !== "qreject") {
				setTuringHead(headPos);
				setTuringState(currentState);
				setTuringStep(history.length);

				const currentChar = tape[headPos]?.char || "_";

				if (currentState === "q0") {
					if (currentChar === "a") {
						setStepDescription(
							`Estado q0: Encontrei 'a' não marcado. Vou marcá-lo como 'X' e procurar um 'b' correspondente.`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed)
						);

						tape[headPos] = { char: "X", marked: true, type: "marked-a" };
						setTuringTape([...tape]);
						addHistory("q0", "Escreve X, vai direita", currentChar);
						headPos++;
						currentState = "q1";
					} else if (currentChar === "_") {
						setStepDescription(
							`Estado q0: Encontrei fim da fita sem nenhum 'a'. Cadeia aceita (caso vazio)!`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed)
						);
						currentState = "qaccept";
						addHistory("q0", "Aceita", currentChar);
					} else {
						setStepDescription(
							`Estado q0: Símbolo inesperado '${currentChar}'. Rejeita.`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed)
						);
						currentState = "qreject";
						addHistory("q0", "Rejeita", currentChar);
					}
				} else if (currentState === "q1") {
					if (currentChar === "a" || currentChar === "X") {
						setStepDescription(
							`Estado q1: Pulando '${currentChar}', procurando 'b'...`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed * 0.6)
						);
						addHistory("q1", "Vai direita", currentChar);
						headPos++;
					} else if (currentChar === "Y") {
						setStepDescription(
							`Estado q1: Encontrei 'Y' (b já marcado), pulando...`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed * 0.6)
						);
						addHistory("q1", "Pula Y, vai direita", currentChar);
						headPos++;
					} else if (currentChar === "b") {
						setStepDescription(
							`Estado q1: Encontrei 'b' correspondente! Marcando como 'Y' e procurando 'c'.`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed)
						);

						tape[headPos] = { char: "Y", marked: true, type: "marked-b" };
						setTuringTape([...tape]);
						addHistory("q1", "Escreve Y, vai direita", currentChar);
						headPos++;
						currentState = "q2";
					} else {
						setStepDescription(
							`Estado q1: Esperava 'b' mas encontrei '${currentChar}'. Rejeita.`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed)
						);
						currentState = "qreject";
						addHistory("q1", "Rejeita", currentChar);
					}
				} else if (currentState === "q2") {
					if (currentChar === "b" || currentChar === "Y") {
						setStepDescription(
							`Estado q2: Pulando '${currentChar}', procurando 'c'...`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed * 0.6)
						);
						addHistory("q2", "Vai direita", currentChar);
						headPos++;
					} else if (currentChar === "Z") {
						setStepDescription(
							`Estado q2: Encontrei 'Z' (c já marcado), pulando...`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed * 0.6)
						);
						addHistory("q2", "Pula Z, vai direita", currentChar);
						headPos++;
					} else if (currentChar === "c") {
						setStepDescription(
							`Estado q2: Encontrei 'c' correspondente! Marcando como 'Z'. Iniciando retorno.`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed)
						);

						tape[headPos] = { char: "Z", marked: true, type: "marked-c" };
						setTuringTape([...tape]);
						addHistory("q2", "Escreve Z, entra retorno", currentChar);
						currentState = "q_return";
					} else if (currentChar === "_") {
						setStepDescription(
							`Estado q2: Fim da fita sem encontrar 'c' não marcado. Rejeita - faltam 'c's.`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed)
						);
						currentState = "qreject";
						addHistory("q2", "Rejeita - faltam c's", currentChar);
					} else {
						setStepDescription(
							`Estado q2: Esperava 'c' mas encontrei '${currentChar}'. Rejeita.`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed)
						);
						currentState = "qreject";
						addHistory("q2", "Rejeita", currentChar);
					}
				} else if (currentState === "q_return") {
					setStepDescription("Retornando a cabeça de leitura para o início...");
					await new Promise((resolve) =>
						setTimeout(resolve, simulationSpeed * 0.3)
					);

					if (headPos > 0) {
						addHistory("q_return", "Move Esquerda", currentChar);
						headPos--;
					} else {
						addHistory("q_return", "Chegou ao início", currentChar);
						currentState = "q3";
					}
				} else if (currentState === "q3") {
					if (currentChar === "X") {
						setStepDescription(
							`Estado q3: Início da fita. Encontrei 'X' já marcado, pulando...`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed * 0.6)
						);
						addHistory("q3", "Vai direita", currentChar);
						headPos++;
					} else if (currentChar === "a") {
						setStepDescription(
							`Estado q3: Encontrei novo 'a' não marcado. Iniciando nova tripla!`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed)
						);
						addHistory("q3", "Novo ciclo", currentChar);
						currentState = "q0";
					} else if (currentChar === "Y") {
						setStepDescription(
							`Estado q3: Verifiquei todos os 'a's. Agora verificando se sobraram 'b's ou 'c's...`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed)
						);
						addHistory("q3", "Vai direita", currentChar);
						headPos++;
						currentState = "q4";
					} else {
						setStepDescription(`Estado q3: Erro de posicionamento. Rejeita.`);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed)
						);
						currentState = "qreject";
						addHistory("q3", "Rejeita", currentChar);
					}
				} else if (currentState === "q4") {
					if (currentChar === "Y") {
						setStepDescription(`Estado q4: Pulando 'Y' marcado...`);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed * 0.6)
						);
						addHistory("q4", "Vai direita", currentChar);
						headPos++;
					} else if (currentChar === "Z") {
						setStepDescription(`Estado q4: Pulando 'Z' marcado...`);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed * 0.6)
						);
						addHistory("q4", "Vai direita", currentChar);
						headPos++;
					} else if (currentChar === "_") {
						setStepDescription(
							`Estado q4: Fim da fita alcançado. Todos símbolos foram marcados corretamente! ACEITA!`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed * 1.5)
						);
						currentState = "qaccept";
						addHistory("q4", "Aceita", currentChar);
					} else {
						setStepDescription(
							`Estado q4: Símbolo não marcado '${currentChar}' restante. Contagens diferentes. Rejeita.`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed)
						);
						currentState = "qreject";
						addHistory("q4", "Rejeita", currentChar);
					}
				}
			}

			if (currentState === "qaccept") {
				setTuringStatus("success");
				setTuringMessage(
					`✓ Cadeia ACEITA! A cadeia "${input}" pertence à linguagem L = {a^n b^n c^n}`
				);
				setStepDescription(
					"Máquina de Turing conseguiu verificar que existem exatamente n 'a's, n 'b's e n 'c's nessa ordem!"
				);
			} else {
				setTuringStatus("error");
				setTuringMessage(
					`✗ Cadeia REJEITADA! A cadeia "${input}" NÃO pertence à linguagem L = {a^n b^n c^n}`
				);
				setStepDescription(
					"As quantidades de a, b e c não são iguais, ou estão fora de ordem."
				);
			}
		} catch {
			setTuringStatus("error");
			setTuringMessage("Erro durante execução");
		}

		setTuringRunning(false);
	};

	const handleReset = () => {
		setTuringTape([]);
		setTuringHead(0);
		setTuringState("q0");
		setTuringStatus("idle");
		setTuringMessage("Aguardando execução...");
		setTuringHistory([]);
		setTuringStep(0);
		setStepDescription("");
	};

	return (
		<>
			<TuringControls
				input={turingInput}
				setInput={setTuringInput}
				running={turingRunning}
				onExecute={simulateTuringMachine}
				onReset={handleReset}
				simulationSpeed={simulationSpeed}
				setSimulationSpeed={setSimulationSpeed}
			/>

			<TuringVisualization
				tape={turingTape}
				head={turingHead}
				state={turingState}
				step={turingStep}
				status={turingStatus}
				message={turingMessage}
				stepDescription={stepDescription}
				running={turingRunning}
				history={turingHistory}
			/>

			<TuringConnection />

			<TuringHowItWorks />
		</>
	);
};
