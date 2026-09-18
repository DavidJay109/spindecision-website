import OptionsPanel from "./OptionsPanel";
import DecisionWheel from "./DecisionWheel";
import CustomizePanel from "./CustomizePanel";
import "../styles/DecisionArea.css";

type DecisionAreaProps = {
    options: string[];
    onAdd: (option: string) => void;
    onDelete: (index: number) => void;

    spinDuration: number;
    onSpinDurationChange: (duration: number) => void;

    eliminateWinner: boolean;
    onEliminateWinnerChange: (enabled: boolean) => void;
};

export default function DecisionArea({
    options,
    onAdd,
    onDelete,
    spinDuration,
    onSpinDurationChange,
    eliminateWinner,
    onEliminateWinnerChange
}: DecisionAreaProps) {

    return (
        <div className="decision-area">

            <OptionsPanel
                options={options}
                onAdd={onAdd}
                onDelete={onDelete}
            />

            <DecisionWheel
                options={options}
                spinDuration={spinDuration}
                eliminateWinner={eliminateWinner}
                onDelete={onDelete}
            />

            <CustomizePanel
                spinDuration={spinDuration}
                onSpinDurationChange={onSpinDurationChange}
                eliminateWinner={eliminateWinner}
                onEliminateWinnerChange={onEliminateWinnerChange}
            />

        </div>
    );
}