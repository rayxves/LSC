import React from "react";
import { TuringTape } from "./TuringTape";
import { StateInfo } from "./StateInfo";
import { StatusMessage } from "../StatusMessage";
import { StepDescription } from "../StepDescription";
import { TuringStateDiagram } from "./TuringStateDiagram";
import { CurrentStateDescription } from "./CurrentStateDescription";
import { HistoryTable } from "./HistoryTable";
import type {
	TapeCell,
	SimulationStatus,
	HistoryEntry,
} from "../../types/types";

interface TuringVisualizationProps {
	tape: TapeCell[];
	head: number;
	state: string;
	step: number;
	status: SimulationStatus;
	message: string;
	stepDescription: string;
	running: boolean;
	history: HistoryEntry[];
}

export const TuringVisualization: React.FC<TuringVisualizationProps> = ({
	tape,
	head,
	state,
	step,
	status,
	message,
	stepDescription,
	running,
	history,
}) => {
	return (
		<>
			<div className="grid lg:grid-cols-2 gap-6">
				<div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
					<h3 className="text-xl font-light mb-4">Fita da Máquina de Turing</h3>

					{tape.length > 0 && (
						<>
							<TuringTape
								tape={tape}
								head={head}
							/>
							<StateInfo
								state={state}
								head={head}
								step={step}
							/>
						</>
					)}

					<StatusMessage
						status={status}
						message={message}
					/>
					<StepDescription
						description={stepDescription}
						isRunning={running}
					/>
				</div>

				<div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
					<h3 className="text-xl font-light mb-4">Diagrama de Estados</h3>
					<TuringStateDiagram currentState={state} />
					<CurrentStateDescription state={state} />
				</div>
			</div>

			<HistoryTable history={history} />
		</>
	);
};
