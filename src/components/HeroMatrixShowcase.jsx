import { useEffect, useRef, useState } from "react";
import "../css/HeroMatrixShowcase.css";

// Generates a random 3x3 matrix with all 9 numbers changing
const getRandom3x3 = () => [
    [
        (Math.random() * 2.4 - 1.2).toFixed(1),
        (Math.random() * 2.4 - 1.2).toFixed(1),
        (Math.random() * 1.6 - 0.8).toFixed(1),
    ],
    [
        (Math.random() * 2.4 - 1.2).toFixed(1),
        (Math.random() * 2.4 - 1.2).toFixed(1),
        (Math.random() * 1.6 - 0.8).toFixed(1),
    ],
    [
        (Math.random() * 1 - 0.5).toFixed(1),
        (Math.random() * 1 - 0.5).toFixed(1),
        (Math.random() * 1.5 + 0.5).toFixed(1),
    ],
];

export default function HeroMatrixShowcase() {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);

    const [matrix, setMatrix] = useState([
        [1.0, 0.0, 0.0],
        [0.0, 1.0, 0.0],
        [0.0, 0.0, 1.0],
    ]);

    const currentMatrixRef = useRef(matrix);

    // Update all 9 numbers every 500ms
    useEffect(() => {
        const interval = setInterval(() => {
            setMatrix(getRandom3x3());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    // Canvas rendering loop
    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;

        const ctx = canvas.getContext("2d");
        let animationFrameId;

        const render = () => {
            const width = (canvas.width = container.clientWidth);
            const height = (canvas.height = container.clientHeight);
            const centerX = width / 2;
            const centerY = height / 2;
            const scale = Math.max(30, height / 10);

            ctx.clearRect(0, 0, width, height);

            // Smooth interpolation toward target matrix
            const target = matrix;
            const curr = currentMatrixRef.current;

            for (let r = 0; r < 3; r++) {
                for (let c = 0; c < 3; c++) {
                    curr[r][c] +=
                        (parseFloat(target[r][c]) - curr[r][c]) * 0.15;
                }
            }

            ctx.save();
            ctx.translate(centerX, centerY);

            // Apply transformation
            const a = curr[0][0];
            const b = curr[1][0];
            const c = curr[0][1];
            const d = curr[1][1];
            const e = curr[0][2] * scale;
            const f = curr[1][2] * scale;

            ctx.transform(a, b, c, d, e, f);

            // High-visibility Grey Grid Lines
            ctx.strokeStyle = "rgba(180, 180, 180, 0.4)";
            ctx.lineWidth = 1.2;

            const gridSize = 10;
            for (let x = -gridSize; x <= gridSize; x++) {
                ctx.beginPath();
                ctx.moveTo(x * scale, -gridSize * scale);
                ctx.lineTo(x * scale, gridSize * scale);
                ctx.stroke();
            }

            for (let y = -gridSize; y <= gridSize; y++) {
                ctx.beginPath();
                ctx.moveTo(-gridSize * scale, y * scale);
                ctx.lineTo(gridSize * scale, y * scale);
                ctx.stroke();
            }

            // Colored Basis Vectors (i-hat red, j-hat blue)
            ctx.lineWidth = 2;

            // X-Axis (i-hat)
            ctx.strokeStyle = "#f87171";
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(scale, 0);
            ctx.stroke();

            // Y-Axis (j-hat)
            ctx.strokeStyle = "#38bdf8";
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -scale);
            ctx.stroke();

            ctx.restore();

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => cancelAnimationFrame(animationFrameId);
    }, [matrix]);

    return (
        <div className="matrix-wrapper" ref={containerRef}>
            <canvas ref={canvasRef} className="matrix-canvas" />

            <div className="matrix-brackets">
                <div className="matrix-grid">
                    {matrix.map((row, rIdx) =>
                        row.map((val, cIdx) => (
                            <span
                                key={`${rIdx}-${cIdx}`}
                                className="matrix-cell"
                            >
                                {val}
                            </span>
                        )),
                    )}
                </div>
            </div>
        </div>
    );
}
