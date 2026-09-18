import { useEffect, useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import DecisionArea from "./components/DecisionArea";

function App() {
    const [options, setOptions] = useState<string[]>(() => {
        const savedOptions = localStorage.getItem("spinDecisionOptions");
        return savedOptions ? JSON.parse(savedOptions) : [];
    });

    const [spinDuration, setSpinDuration] = useState(() => {
        const savedDuration = localStorage.getItem("spinDecisionDuration");
        return savedDuration ? Number(savedDuration) : 5;
    });

    const [eliminateWinner, setEliminateWinner] = useState(() => {
        return localStorage.getItem("spinDecisionEliminate") === "true";
    });

    useEffect(() => {
        localStorage.setItem(
            "spinDecisionOptions",
            JSON.stringify(options)
        );
    }, [options]);

    useEffect(() => {
        localStorage.setItem(
            "spinDecisionDuration",
            spinDuration.toString()
        );
    }, [spinDuration]);

    useEffect(() => {
        localStorage.setItem(
            "spinDecisionEliminate",
            eliminateWinner.toString()
        );
    }, [eliminateWinner]);

    const handleAdd = (option: string) => {
        setOptions([...options, option]);
    };

    const handleDelete = (index: number) => {
        setOptions(options.filter((_, i) => i !== index));
    };

    return (
        <>
            <Header />

            <HeroSection />

            <DecisionArea
                options={options}
                onAdd={handleAdd}
                onDelete={handleDelete}
                spinDuration={spinDuration}
                onSpinDurationChange={setSpinDuration}
                eliminateWinner={eliminateWinner}
                onEliminateWinnerChange={setEliminateWinner}
            />
        </>
    );
}

export default App;