import "../styles/OptionsPanel.css"
import { useState } from "react";

type OptionInputProps = {
    onAdd: (option: string) => void;
};
export default function OptionInput({ onAdd }: OptionInputProps) {
    
    const [inputValue, setInputValue] = useState("");

    const handleAdd = () => {
        if (inputValue.trim() === "") {
           return;
        }
        onAdd(inputValue);
        setInputValue("");
    }
    
    
    return(
        <div className="option-input">
            <input type="text" placeholder="Add choice..." value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
            <button onClick={handleAdd}>+</button>
        </div>
    );
}