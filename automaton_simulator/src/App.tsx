import React, { useState } from "react";
import { BookOpen, Cpu, Layers } from "lucide-react";
import { ComparativeSimulationPage } from "./pages/ComparativeSimulationPage";
import { TuringMachinePage } from "./pages/TuringMachinePage";
import { UseCasesPage } from "./pages/UseCasesPage";

function App() {
	const [activeTab, setActiveTab] = useState<
		"comparative" | "turing" | "cases"
	>("comparative");

	return (
		<div className="min-h-screen bg-neutral-950 text-neutral-100">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<header className="mb-8">
					<h1 className="text-4xl font-light mb-3 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
						Linguagens Sensíveis ao Contexto
					</h1>
					<p className="text-neutral-400 text-lg">
						Demonstração interativa das limitações de LC e poder de LSC
					</p>
				</header>

				<nav className="flex gap-3 mb-8 overflow-x-auto pb-2">
					<button
						onClick={() => setActiveTab("comparative")}
						className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
							activeTab === "comparative"
								? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
								: "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
						}`}>
						<BookOpen size={20} />
						<span>3.1 e 3.2 - Limitações LC vs LSC</span>
					</button>

					<button
						onClick={() => setActiveTab("turing")}
						className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
							activeTab === "turing"
								? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
								: "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
						}`}>
						<Cpu size={20} />
						<span>Máquina de Turing & LSC</span>
					</button>

					<button
						onClick={() => setActiveTab("cases")}
						className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 whitespace-nowrap ${
							activeTab === "cases"
								? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
								: "bg-neutral-800 text-neutral-300 hover:bg-neutral-700"
						}`}>
						<Layers size={20} />
						<span>3.3 - Casos Práticos</span>
					</button>
				</nav>

				<main>
					{activeTab === "comparative" && <ComparativeSimulationPage />}
					{activeTab === "turing" && <TuringMachinePage />}
					{activeTab === "cases" && <UseCasesPage />}
				</main>

				<footer className="mt-12 pt-8 border-t border-neutral-800 text-center text-neutral-500 text-sm">
					<p>Simulador Didático de Linguagens Sensíveis ao Contexto</p>
					<p className="mt-1">LC ⊂ LSC ⊂ MT | Hierarquia de Chomsky</p>
				</footer>
			</div>
		</div>
	);
}

export default App;
