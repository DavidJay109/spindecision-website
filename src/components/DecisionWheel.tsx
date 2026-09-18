
import { useState } from "react";
import confetti from "canvas-confetti";
import WinnerModal from "./WinnerModal";
import "../styles/DecisionWheel.css";

type DecisionWheelProps = {
    options: string[];
    spinDuration: number;
    eliminateWinner: boolean;
    onDelete: (index: number) => void;
};

export default function DecisionWheel({
    options,
    spinDuration,
    eliminateWinner,
    onDelete
}: DecisionWheelProps) {

    const [rotation, setRotation] = useState(0);
    const [winner, setWinner] = useState<string | null>(null);
    const [isSpinning, setIsSpinning] = useState(false);

    const sectionSize =
        options.length > 0 ? 100 / options.length : 100;

    const gradient = options.map((_, index) => {
        const start = index * sectionSize;
        const end = (index + 1) * sectionSize;

        const hue = (index * 360) / options.length;
        const color = `hsl(${hue}, 60%, 70%)`;

        return `${color} ${start}% ${end}%`;
    }).join(", ");

    // Make the text smaller when there are more options
    const labelFontSize =
        options.length <= 5 ? "0.75rem" :
        options.length <= 8 ? "0.7rem" :
        options.length <= 12 ? "0.62rem" :
        options.length <= 16 ? "0.55rem" :
        "0.48rem";

    const handleSpin = () => {
        if (options.length === 0 || isSpinning) {
            return;
        }

        setIsSpinning(true);

        const randomIndex =
            Math.floor(Math.random() * options.length);

        const sectionSize = 360 / options.length;

        const winnerAngle =
            randomIndex * sectionSize + sectionSize / 2;

        const currentAngle = rotation % 360;

        const extraRotation =
            (360 - currentAngle - winnerAngle + 360) % 360;

        const targetRotation =
            rotation + 360 * 5 + extraRotation;

        setRotation(targetRotation);

        setTimeout(() => {
            setWinner(options[randomIndex]);

            confetti({
                particleCount: 120,
                spread: 80,
                origin: {
                    y: 0.6
                }
            });

            if (eliminateWinner) {
                onDelete(randomIndex);
            }

            setIsSpinning(false);
        }, spinDuration * 1000);
    };

    return (
        <div className="decision-wheel">

            <div className="wheel-container">

                <div className="pointer"></div>

                <div
                    className="wheel"
                    style={{
                        background:
                            options.length > 0
                                ? `conic-gradient(${gradient})`
                                : "#e8e4ef",

                        transform: `rotate(${rotation}deg)`,

                        transition:
                            `transform ${spinDuration}s ease-out`
                    }}
                >

                    {options.map((option, index) => {
                        const angle =
                            index * (360 / options.length) +
                            (180 / options.length);

                        return (
                            <div
                                className="wheel-label"
                                key={index}
                                style={{
                                    transform:
                                        `rotate(${angle}deg) translateY(-145px)`
                                }}
                            >
                                <span
                                    style={{
                                        fontSize: labelFontSize
                                    }}
                                >
                                    {option}
                                </span>
                            </div>
                        );
                    })}

                    <div className="wheel-center">
                        ?
                    </div>

                </div>

            </div>

            <button
                className="spin-button"
                onClick={handleSpin}
                disabled={isSpinning || options.length === 0}
            >
                {isSpinning ? "SPINNING..." : "SPIN"}
            </button>

            {winner && (
                <WinnerModal
                    winner={winner}
                    onClose={() => setWinner(null)}
                />
            )}

        </div>
    );
}
