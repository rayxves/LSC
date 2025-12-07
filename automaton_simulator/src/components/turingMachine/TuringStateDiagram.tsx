import React from "react";

interface TuringStateDiagramProps {
	currentState: string;
}

export const TuringStateDiagram: React.FC<TuringStateDiagramProps> = ({
	currentState,
}) => {
	return (
		<svg
			viewBox="0 0 400 550"
			className="w-full h-auto max-h-[500px]">
			<defs>
				<marker
					id="arrowhead"
					markerWidth="10"
					markerHeight="10"
					refX="9"
					refY="3"
					orient="auto">
					<polygon
						points="0 0, 10 3, 0 6"
						fill="#737373"
					/>
				</marker>
				<marker
					id="arrowhead-active"
					markerWidth="10"
					markerHeight="10"
					refX="9"
					refY="3"
					orient="auto">
					<polygon
						points="0 0, 10 3, 0 6"
						fill="#60a5fa"
					/>
				</marker>
			</defs>

			<circle
				cx="200"
				cy="50"
				r="35"
				fill={currentState === "q0" ? "#1e3a8a" : "#262626"}
				stroke={currentState === "q0" ? "#3b82f6" : "#525252"}
				strokeWidth="3"
			/>
			<text
				x="200"
				y="55"
				textAnchor="middle"
				fill={currentState === "q0" ? "#60a5fa" : "#a3a3a3"}
				fontSize="18"
				fontWeight="bold">
				q0
			</text>
			<text
				x="200"
				y="15"
				textAnchor="middle"
				fill="#737373"
				fontSize="11">
				início
			</text>

			<circle
				cx="80"
				cy="150"
				r="35"
				fill={currentState === "q1" ? "#1e3a8a" : "#262626"}
				stroke={currentState === "q1" ? "#3b82f6" : "#525252"}
				strokeWidth="3"
			/>
			<text
				x="80"
				y="155"
				textAnchor="middle"
				fill={currentState === "q1" ? "#60a5fa" : "#a3a3a3"}
				fontSize="18"
				fontWeight="bold">
				q1
			</text>

			<circle
				cx="200"
				cy="150"
				r="35"
				fill={currentState === "q2" ? "#1e3a8a" : "#262626"}
				stroke={currentState === "q2" ? "#3b82f6" : "#525252"}
				strokeWidth="3"
			/>
			<text
				x="200"
				y="155"
				textAnchor="middle"
				fill={currentState === "q2" ? "#60a5fa" : "#a3a3a3"}
				fontSize="18"
				fontWeight="bold">
				q2
			</text>

			<circle
				cx="320"
				cy="150"
				r="35"
				fill={currentState === "q3" ? "#1e3a8a" : "#262626"}
				stroke={currentState === "q3" ? "#3b82f6" : "#525252"}
				strokeWidth="3"
			/>
			<text
				x="320"
				y="155"
				textAnchor="middle"
				fill={currentState === "q3" ? "#60a5fa" : "#a3a3a3"}
				fontSize="18"
				fontWeight="bold">
				q3
			</text>

			<circle
				cx="200"
				cy="250"
				r="35"
				fill={currentState === "q4" ? "#1e3a8a" : "#262626"}
				stroke={currentState === "q4" ? "#3b82f6" : "#525252"}
				strokeWidth="3"
			/>
			<text
				x="200"
				y="255"
				textAnchor="middle"
				fill={currentState === "q4" ? "#60a5fa" : "#a3a3a3"}
				fontSize="18"
				fontWeight="bold">
				q4
			</text>

			<circle
				cx="100"
				cy="380"
				r="35"
				fill={currentState === "qaccept" ? "#14532d" : "#262626"}
				stroke={currentState === "qaccept" ? "#22c55e" : "#525252"}
				strokeWidth="3"
			/>
			<circle
				cx="100"
				cy="380"
				r="30"
				fill="none"
				stroke={currentState === "qaccept" ? "#22c55e" : "#525252"}
				strokeWidth="2"
			/>
			<text
				x="100"
				y="365"
				textAnchor="middle"
				fill={currentState === "qaccept" ? "#4ade80" : "#a3a3a3"}
				fontSize="14"
				fontWeight="bold">
				q
			</text>
			<text
				x="100"
				y="380"
				textAnchor="middle"
				fill={currentState === "qaccept" ? "#4ade80" : "#a3a3a3"}
				fontSize="14"
				fontWeight="bold">
				accept
			</text>

			<circle
				cx="300"
				cy="380"
				r="35"
				fill={currentState === "qreject" ? "#7f1d1d" : "#262626"}
				stroke={currentState === "qreject" ? "#ef4444" : "#525252"}
				strokeWidth="3"
			/>
			<text
				x="300"
				y="365"
				textAnchor="middle"
				fill={currentState === "qreject" ? "#f87171" : "#a3a3a3"}
				fontSize="14"
				fontWeight="bold">
				q
			</text>
			<text
				x="300"
				y="380"
				textAnchor="middle"
				fill={currentState === "qreject" ? "#f87171" : "#a3a3a3"}
				fontSize="14"
				fontWeight="bold">
				reject
			</text>

			<path
				d="M 180 80 L 100 120"
				stroke={
					currentState === "q0" || currentState === "q1" ? "#60a5fa" : "#525252"
				}
				strokeWidth="2"
				fill="none"
				markerEnd={
					currentState === "q0" || currentState === "q1"
						? "url(#arrowhead-active)"
						: "url(#arrowhead)"
				}
			/>
			<text
				x="135"
				y="95"
				fill="#737373"
				fontSize="10">
				a→X,R
			</text>

			<path
				d="M 115 150 L 165 150"
				stroke={
					currentState === "q1" || currentState === "q2" ? "#60a5fa" : "#525252"
				}
				strokeWidth="2"
				fill="none"
				markerEnd={
					currentState === "q1" || currentState === "q2"
						? "url(#arrowhead-active)"
						: "url(#arrowhead)"
				}
			/>
			<text
				x="135"
				y="145"
				fill="#737373"
				fontSize="10">
				b→Y,R
			</text>

			<path
				d="M 235 150 L 285 150"
				stroke={
					currentState === "q2" || currentState === "q3" ? "#60a5fa" : "#525252"
				}
				strokeWidth="2"
				fill="none"
				markerEnd={
					currentState === "q2" || currentState === "q3"
						? "url(#arrowhead-active)"
						: "url(#arrowhead)"
				}
			/>
			<text
				x="255"
				y="145"
				fill="#737373"
				fontSize="10">
				c→Z,L*
			</text>

			<path
				d="M 295 175 Q 250 200 200 215"
				stroke={
					currentState === "q3" || currentState === "q4" ? "#60a5fa" : "#525252"
				}
				strokeWidth="2"
				fill="none"
				markerEnd={
					currentState === "q3" || currentState === "q4"
						? "url(#arrowhead-active)"
						: "url(#arrowhead)"
				}
			/>
			<text
				x="260"
				y="195"
				fill="#737373"
				fontSize="10">
				Y→R
			</text>

			<path
				d="M 305 115 Q 340 80 340 50 Q 340 20 300 10 Q 260 0 220 10 Q 180 20 180 50"
				stroke={
					currentState === "q3" || currentState === "q0" ? "#60a5fa" : "#525252"
				}
				strokeWidth="2"
				fill="none"
				markerEnd={
					currentState === "q3" || currentState === "q0"
						? "url(#arrowhead-active)"
						: "url(#arrowhead)"
				}
			/>
			<text
				x="310"
				y="45"
				fill="#737373"
				fontSize="10">
				a→q0
			</text>

			<path
				d="M 180 275 L 125 355"
				stroke={
					currentState === "q4" || currentState === "qaccept"
						? "#22c55e"
						: "#525252"
				}
				strokeWidth="2"
				fill="none"
				markerEnd={
					currentState === "q4" || currentState === "qaccept"
						? "url(#arrowhead-active)"
						: "url(#arrowhead)"
				}
			/>
			<text
				x="145"
				y="310"
				fill="#22c55e"
				fontSize="11"
				fontWeight="bold">
				_→aceita
			</text>

			<path
				d="M 75 115 Q 40 80 40 50 Q 40 20 80 10 Q 120 0 160 10 Q 180 15 185 30"
				stroke="#525252"
				strokeWidth="2"
				fill="none"
				markerEnd="url(#arrowhead)"
				strokeDasharray="4,2"
			/>
			<text
				x="15"
				y="65"
				fill="#737373"
				fontSize="9">
				X,a,Y→R
			</text>

			<path
				d="M 180 175 Q 150 200 150 230 Q 150 260 170 275"
				stroke="#525252"
				strokeWidth="2"
				fill="none"
				markerEnd="url(#arrowhead)"
				strokeDasharray="4,2"
			/>
			<text
				x="120"
				y="225"
				fill="#737373"
				fontSize="9">
				Y,b,Z→R
			</text>

			<path
				d="M 200 285 L 200 320"
				stroke="#525252"
				strokeWidth="2"
				fill="none"
				markerEnd="url(#arrowhead)"
				strokeDasharray="4,2"
			/>
			<text
				x="205"
				y="305"
				fill="#737373"
				fontSize="9">
				Y,Z→R
			</text>

			<circle
				cx="200"
				cy="15"
				r="3"
				fill="#737373"
			/>
			<path
				d="M 200 15 L 200 20"
				stroke="#737373"
				strokeWidth="2"
				markerEnd="url(#arrowhead)"
			/>
		</svg>
	);
};
