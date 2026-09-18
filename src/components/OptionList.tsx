import { Trash2 } from "lucide-react";

type OptionListProps = {
    options: string[];
    onDelete: (index: number) => void;
};

export default function OptionList({ options, onDelete }: OptionListProps) {
    return (
        <div className="option-list">
            {options.map((option, index) => (
                <div className="option-item" key={index}>
                    <span>{option}</span>

                    <button
                        className="delete-button"
                        onClick={() => onDelete(index)}
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            ))}
        </div>
    );
}