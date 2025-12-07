import React, { useState } from "react";
import {
	UseCasesHeader,
	DNAAnalysisCase,
	SyntaxValidationCase,
	SemanticAnalysisCase,
	WhyCSLSection,
} from "../components/useCases";
import type { TapeCell, SimulationStatus } from "../types/types";

export const UseCasesPage: React.FC = () => {
	const [simulationSpeed, setSimulationSpeed] = useState(1000);

	const [case1Input, setCase1Input] = useState("ATGATGCCC");
	const [case1Simulating, setCase1Simulating] = useState(false);
	const [case1Tape, setCase1Tape] = useState<TapeCell[]>([]);
	const [case1Head, setCase1Head] = useState(0);
	const [case1Status, setCase1Status] = useState<SimulationStatus>("idle");
	const [case1Message, setCase1Message] = useState("Aguardando análise...");
	const [case1Result, setCase1Result] = useState<any>(null);
	const [case1Step, setCase1Step] = useState("");

	const [case2Input, setCase2Input] = useState("{{[]}}");
	const [case2Simulating, setCase2Simulating] = useState(false);
	const [case2Tape, setCase2Tape] = useState<TapeCell[]>([]);
	const [case2Head, setCase2Head] = useState(0);
	const [case2Status, setCase2Status] = useState<SimulationStatus>("idle");
	const [case2Message, setCase2Message] = useState("Aguardando validação...");
	const [case2Step, setCase2Step] = useState("");

	const [case3Input, setCase3Input] = useState("print(y);\nint y = 3;");
	const [case3Simulating, setCase3Simulating] = useState(false);
	const [case3Lines, setCase3Lines] = useState<any[]>([]);
	const [case3Head, setCase3Head] = useState(0);
	const [case3Status, setCase3Status] = useState<SimulationStatus>("idle");
	const [case3Message, setCase3Message] = useState("Aguardando análise...");
	const [case3Symbols, setCase3Symbols] = useState<any[]>([]);
	const [case3Errors, setCase3Errors] = useState<string[]>([]);
	const [case3Step, setCase3Step] = useState("");

	const simulateCase1 = async () => {
		setCase1Simulating(true);
		setCase1Status("idle");
		setCase1Message("Iniciando análise de sequência genética com LSC...");
		setCase1Step("");

		const sequence = case1Input.toUpperCase();
		const tape: TapeCell[] = sequence.split("").map((c) => ({
			char: c,
			marked: false,
			type: "input" as const,
		}));

		setCase1Tape([...tape]);
		await new Promise((resolve) => setTimeout(resolve, simulationSpeed));

		let startCodons = 0;

		setCase1Step("LSC fazendo 1ª passada: Procurando padrões ATG...");
		setCase1Message(
			"Fase 1: Identificando códons ATG (precisa ver 3 posições consecutivas)"
		);
		await new Promise((resolve) => setTimeout(resolve, simulationSpeed));

		let i = 0;
		for (i = 0; i <= tape.length - 3; i++) {
			setCase1Head(i);
			await new Promise((resolve) =>
				setTimeout(resolve, simulationSpeed * 0.5)
			);

			if (
				tape[i].char === "A" &&
				tape[i + 1].char === "T" &&
				tape[i + 2].char === "G"
			) {
				tape[i].type = "marked-a";
				tape[i + 1].type = "marked-a";
				tape[i + 2].type = "marked-a";
				setCase1Tape([...tape]);
				startCodons++;
				setCase1Step(
					`Encontrado códon ATG nas posições ${i}-${i + 1}-${
						i + 2
					}! LSC verifica 3 símbolos juntos.`
				);
				await new Promise((resolve) => setTimeout(resolve, simulationSpeed));
			}
		}

		await new Promise((resolve) => setTimeout(resolve, simulationSpeed));

		setCase1Step("Rebobinando para início da fita...");
		let rewindHead = i;
		while (rewindHead > 0) {
			rewindHead--;
			setCase1Head(rewindHead);
			await new Promise((r) => setTimeout(r, simulationSpeed * 0.2));
		}

		setCase1Step("LSC fazendo 2ª passada: Calculando conteúdo GC...");
		setCase1Message(
			"Fase 2: LSC volta ao início da fita e calcula conteúdo GC"
		);
		await new Promise((resolve) => setTimeout(resolve, simulationSpeed * 0.8));

		let gcContent = 0;
		for (let i = 0; i < tape.length; i++) {
			setCase1Head(i);
			await new Promise((resolve) =>
				setTimeout(resolve, simulationSpeed * 0.3)
			);
			if (tape[i].char === "G" || tape[i].char === "C") {
				gcContent++;
			}
		}

		const gcPercentage = ((gcContent / sequence.length) * 100).toFixed(1);

		setCase1Result({
			startCodons,
			gcPercentage,
			length: sequence.length,
			type: parseFloat(gcPercentage) > 50 ? "GC-rico" : "AT-rico",
		});

		setCase1Status("success");
		setCase1Message(
			`✅ Análise completa! LSC encontrou ${startCodons} códon(s) ATG. ` +
				`Conteúdo GC: ${gcPercentage}%. Sequência ${sequence.length}bp é ${
					parseFloat(gcPercentage) > 50 ? "GC-rica" : "AT-rica"
				}.`
		);
		setCase1Step(
			"LSC consegue fazer 2 passadas: (1) procurar padrão ATG, (2) calcular estatísticas. " +
				"Fita finita mantém todos os dados disponíveis."
		);
		setCase1Head(-1);

		setCase1Simulating(false);
	};

	const simulateCase2 = async () => {
		setCase2Simulating(true);
		setCase2Status("idle");
		setCase2Message("Iniciando validação de aninhamento com LSC...");
		setCase2Step("");

		const chars = case2Input.split("");
		const tape: TapeCell[] = chars.map((c) => ({ char: c, marked: false }));
		setCase2Tape([...tape]);

		await new Promise((resolve) => setTimeout(resolve, simulationSpeed));

		const pairs = [
			{ open: "{", close: "}" },
			{ open: "[", close: "]" },
			{ open: "(", close: ")" },
		];

		let iteration = 0;

		setCase2Step(
			'LSC ignora símbolos marcados, tornando os não-marcados "adjacentes".'
		);
		setCase2Message("LSC processa a fita fazendo múltiplas passadas");
		await new Promise((resolve) => setTimeout(resolve, simulationSpeed));

		while (true) {
			let pairsFoundThisIteration = 0;
			iteration++;

			setCase2Message(
				`Iteração ${iteration}: LSC procurando pares de não-marcados...`
			);

			for (let i = 0; i < tape.length; i++) {
				if (tape[i].marked) continue;

				setCase2Head(i);
				await new Promise((resolve) =>
					setTimeout(resolve, simulationSpeed * 0.25)
				);

				let nextUnmarkedIdx = -1;
				for (let j = i + 1; j < tape.length; j++) {
					if (!tape[j].marked) {
						nextUnmarkedIdx = j;
						break;
					}
				}

				if (nextUnmarkedIdx === -1) continue;

				for (const pair of pairs) {
					if (
						tape[i].char === pair.open &&
						tape[nextUnmarkedIdx].char === pair.close
					) {
						tape[i].marked = true;
						tape[nextUnmarkedIdx].marked = true;
						pairsFoundThisIteration++;
						setCase2Tape([...tape]);
						setCase2Step(
							`LSC marcou par '${pair.open}${pair.close}' (posições ${i},${nextUnmarkedIdx}). ` +
								`Ignorando marcados, eles são "adjacentes"! Total nesta iteração: ${pairsFoundThisIteration}.`
						);
						await new Promise((resolve) =>
							setTimeout(resolve, simulationSpeed * 0.6)
						);
						break;
					}
				}
			}

			if (pairsFoundThisIteration === 0) {
				setCase2Step(
					`Iteração ${iteration}: Nenhum par encontrado. Processo concluído.`
				);
				break;
			} else {
				setCase2Step(
					`Fim da iteração ${iteration}: Marcou ${pairsFoundThisIteration} par(es). ` +
						`LSC volta ao início para nova passada...`
				);
				await new Promise((resolve) =>
					setTimeout(resolve, simulationSpeed * 0.8)
				);
			}
		}

		setCase2Head(-1);
		const unmarked = tape.filter((cell) => !cell.marked);

		if (unmarked.length === 0) {
			setCase2Status("success");
			setCase2Message(
				`✅ Aninhamento válido! LSC validou todos os pares em ${iteration} iteração(ões). ` +
					`Cada símbolo foi corretamente pareado.`
			);
			setCase2Step(
				'LSC consegue validar aninhamento complexo: marca pares e os trata como "removidos", ' +
					"tornando símbolos restantes adjacentes para próxima iteração."
			);
		} else {
			setCase2Status("error");
			const unmarkedStr = unmarked.map((c) => c.char).join("");
			setCase2Message(
				`❌ Aninhamento inválido! Após ${iteration} passada(s), sobraram ${unmarked.length} símbolo(s) ` +
					`sem par: "${unmarkedStr}"`
			);
			setCase2Step(
				"LSC detectou símbolos que não têm par correspondente. " +
					"Fita finita (LBA) permite ver exatamente onde está o erro."
			);
		}

		setCase2Simulating(false);
	};

	const simulateCase3 = async () => {
		setCase3Simulating(true);
		setCase3Status("idle");
		setCase3Message("Iniciando análise semântica com LSC...");
		setCase3Step("");

		const lines = case3Input.split("\n");
		const linesData: any[] = [];
		const symbols: any[] = [];
		const errors: string[] = [];

		setCase3Step(
			"Fase 1: LSC fazendo 1ª passada - construindo tabela de símbolos"
		);
		setCase3Message(
			"LSC lê TODAS as linhas primeiro para saber quais variáveis existem"
		);
		await new Promise((resolve) => setTimeout(resolve, simulationSpeed));

		for (let i = 0; i < lines.length; i++) {
			setCase3Head(i);
			const line = lines[i].trim();

			if (!line) {
				linesData.push({ line, type: "empty", lineNum: i + 1 });
				continue;
			}

			if (
				line.startsWith("int ") ||
				line.startsWith("float ") ||
				line.startsWith("string ")
			) {
				const match = line.match(/^(int|float|string)\s+(\w+)/);
				if (match) {
					const [, type, varName] = match;
					symbols.push({ name: varName, type, line: i + 1 });
					linesData.push({ line, type: "declaration", lineNum: i + 1 });
					setCase3Symbols([...symbols]);
					setCase3Step(
						`LSC registrou: variável '${varName}' tipo ${type} declarada na linha ${
							i + 1
						}`
					);
				}
			} else if (line.startsWith("print(")) {
				linesData.push({ line, type: "usage", lineNum: i + 1 });
			} else {
				linesData.push({ line, type: "normal", lineNum: i + 1 });
			}

			setCase3Lines([...linesData]);
			await new Promise((resolve) =>
				setTimeout(resolve, simulationSpeed * 0.7)
			);
		}

		await new Promise((resolve) => setTimeout(resolve, simulationSpeed));

		setCase3Step("Fase 2: LSC fazendo 2ª passada - validando uso de variáveis");
		setCase3Message("LSC verifica: cada variável USADA foi DECLARADA antes?");
		await new Promise((resolve) => setTimeout(resolve, simulationSpeed));

		for (let i = 0; i < linesData.length; i++) {
			setCase3Head(i);
			const lineData = linesData[i];

			if (lineData.line.startsWith("print(")) {
				const match = lineData.line.match(/print\((\w+)\)/);
				if (match) {
					const varName = match[1];

					const declaredBefore = symbols.find(
						(s) => s.name === varName && s.line < lineData.lineNum
					);

					if (!declaredBefore) {
						lineData.type = "error";
						lineData.error = `Variável '${varName}' usada sem declaração anterior`;
						errors.push(
							`Linha ${lineData.lineNum}: '${varName}' não foi declarada antes de ser usada`
						);
						setCase3Step(
							`❌ LSC detectou erro na linha ${lineData.lineNum}: '${varName}' usada antes da declaração!`
						);
					} else {
						setCase3Step(
							`✓ LSC validou: '${varName}' foi declarada antes (linha ${declaredBefore.line})`
						);
					}
				}
			}

			setCase3Lines([...linesData]);
			await new Promise((resolve) =>
				setTimeout(resolve, simulationSpeed * 0.7)
			);
		}

		setCase3Errors(errors);
		setCase3Head(-1);

		if (errors.length > 0) {
			setCase3Status("error");
			setCase3Message(
				`❌ LSC encontrou ${errors.length} erro(s) semântico(s). ` +
					`2 passadas permitiram validar: declaração deve vir ANTES do uso.`
			);
			setCase3Step(
				"LSC consegue verificar dependências não-locais (ordem de declaração) " +
					"através de 2 passadas na fita finita."
			);
		} else {
			setCase3Status("success");
			setCase3Message(
				"✅ Código válido! LSC verificou que todas as variáveis foram declaradas antes do uso. "
			);
			setCase3Step(
				"LSC = LBA permite análise semântica: " +
					"(1ª passada) construir tabela de símbolos, (2ª passada) validar referências."
			);
		}

		setCase3Simulating(false);
	};

	return (
		<>
			<UseCasesHeader
				simulationSpeed={simulationSpeed}
				setSimulationSpeed={setSimulationSpeed}
			/>

			<DNAAnalysisCase
				input={case1Input}
				setInput={setCase1Input}
				simulating={case1Simulating}
				tape={case1Tape}
				head={case1Head}
				status={case1Status}
				message={case1Message}
				result={case1Result}
				step={case1Step}
				onSimulate={simulateCase1}
			/>

			<SyntaxValidationCase
				input={case2Input}
				setInput={setCase2Input}
				simulating={case2Simulating}
				tape={case2Tape}
				head={case2Head}
				status={case2Status}
				message={case2Message}
				step={case2Step}
				onSimulate={simulateCase2}
			/>

			<SemanticAnalysisCase
				input={case3Input}
				setInput={setCase3Input}
				simulating={case3Simulating}
				lines={case3Lines}
				head={case3Head}
				status={case3Status}
				message={case3Message}
				symbols={case3Symbols}
				errors={case3Errors}
				step={case3Step}
				onSimulate={simulateCase3}
			/>

			<WhyCSLSection />
		</>
	);
};
