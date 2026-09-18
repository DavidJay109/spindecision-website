import OptionInput from "./OptionInput";
import OptionList from "./OptionList";
import "../styles/OptionsPanel.css";

type OptionsPanelProps = {
    options: string[];
    onAdd: (option: string) => void;
    onDelete: (index: number) => void;
};

export default function OptionsPanel({
    options,
    onAdd,
    onDelete
}: OptionsPanelProps) {

    return (
        <div className="options-panel">
            <h2>Your Options</h2>

            <OptionInput onAdd={onAdd} />

            <OptionList
                options={options}
                onDelete={onDelete}
            />
        </div>
    );
}
