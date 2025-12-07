import React from "react";

interface CurrentStateDescriptionProps {
	state: string;
}

export const CurrentStateDescription: React.FC<
	CurrentStateDescriptionProps
> = ({ state }) => {
	const getStateColor = () => {
		if (state === "qaccept") return "#4ade80";
		if (state === "qreject") return "#f87171";
		if (state === "q_return") return "#a855f7";
		if (state.startsWith("q")) return "#60a5fa";
		return "#a3a3a3";
	};

	const getStateDescription = () => {
		switch (state) {
			case "q0":
				return "Marca primeiro 'a' não marcado";
			case "q1":
				return "Procura 'b' correspondente";
			case "q2":
				return "Procura 'c' correspondente";
			case "q_return":
				return "Rebobina para o início da fita";
			case "q3":
				return "Verifica início do novo ciclo";
			case "q4":
				return "Verifica se todos foram marcados";
			case "qaccept":
				return "✓ Cadeia aceita!";
			case "qreject":
				return "✗ Cadeia rejeitada";
			default:
				return "";
		}
	};

	return (
		<div
			className={`p-3 rounded-lg border mt-4 ${
				state === "q0" ||
				state === "q1" ||
				state === "q2" ||
				state === "q3" ||
				state === "q4"
					? "bg-blue-900/20 border-blue-600"
					: state === "q_return"
					? "bg-purple-900/20 border-purple-600"
					: state === "qaccept"
					? "bg-emerald-900/20 border-emerald-600"
					: state === "qreject"
					? "bg-red-900/20 border-red-600"
					: "bg-neutral-800/50 border-neutral-700"
			}`}>
			<div
				className="font-medium mb-1 text-sm"
				style={{ color: getStateColor() }}>
				Estado Atual: {state}
			</div>
			<div className="text-neutral-400 text-xs">{getStateDescription()}</div>
		</div>
	);
};
