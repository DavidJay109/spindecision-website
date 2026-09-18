import "../styles/CustomizePanel.css";

type CustomizePanelProps = {
    spinDuration: number;
    onSpinDurationChange: (duration: number) => void;

    eliminateWinner: boolean;
    onEliminateWinnerChange: (enabled: boolean) => void;
};

export default function CustomizePanel({
    spinDuration,
    onSpinDurationChange,
    eliminateWinner,
    onEliminateWinnerChange
}: CustomizePanelProps) {

    return (
        <div className="customize-panel">

            <h2>Customize</h2>

            <div className="customize-option">

                <div className="option-header">
                    <label>Spin Duration</label>
                    <span>{spinDuration}s</span>
                </div>

                <input
                    type="range"
                    min="1"
                    max="10"
                    value={spinDuration}
                    onChange={(e) =>
                        onSpinDurationChange(Number(e.target.value))
                    }
                />

            </div>

            <div className="toggle-option">

                <span>Eliminate Winner</span>

                <label className="toggle">
                    <input
                        type="checkbox"
                        checked={eliminateWinner}
                        onChange={(e) =>
                            onEliminateWinnerChange(e.target.checked)
                        }
                    />

                    <span className="toggle-slider"></span>
                </label>

            </div>

        </div>
    );
}