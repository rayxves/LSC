export interface TapeCell {
	char: string;
	marked: boolean;
	type?: "input" | "blank" | "marked-a" | "marked-b" | "marked-c";
}

export interface HistoryEntry {
	step: number;
	state: string;
	headPos: number;
	action: string;
	symbol: string;
	tape: string;
}

export type SimulationStatus = "idle" | "success" | "error";
export type SimulationPhase = "idle" | "pda" | "lba";

export interface CharCounts {
	aCount: number;
	bCount: number;
	cCount: number;
}

export interface GermanToken {
	word: string;
	type?: string;
	case?: string;
}

export interface SymbolTableEntry {
	name: string;
	type: string;
	line: number;
}

export interface CompilerLine {
	line: string;
	type: "declaration" | "usage" | "error" | "normal";
	error?: string;
}
