import { useEffect, useState } from "react";
import { Moon, Sun, CircleHelp } from "lucide-react";
import "../styles/Header.css";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("spinDecisionDarkMode") === "true";
    });

    const [showHelp, setShowHelp] = useState(false);

    useEffect(() => {
        document.body.classList.toggle("dark-mode", darkMode);

        localStorage.setItem(
            "spinDecisionDarkMode",
            darkMode.toString()
        );
    }, [darkMode]);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            <header className={`header ${scrolled ? "glass" : ""}`}>
                <div className="logo">
                    <h2>SpinDecision</h2>
                </div>

                <nav>
                    <a href="#">Home</a>
                </nav>

                <div className="icons">
                    <button
                        onClick={() => setDarkMode(!darkMode)}
                        aria-label="Toggle dark mode"
                    >
                        {darkMode ? (
                            <Sun size={19} />
                        ) : (
                            <Moon size={19} />
                        )}
                    </button>

                    <button
                        onClick={() => setShowHelp(true)}
                        aria-label="Help"
                    >
                        <CircleHelp size={19} />
                    </button>
                </div>
            </header>

            {showHelp && (
                <div
                    className="help-overlay"
                    onClick={() => setShowHelp(false)}
                >
                    <div
                        className="help-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <h2>How to use SpinDecision</h2>

                        <p>
                            Add your choices on the left, then press
                            SPIN to let the wheel decide.
                        </p>

                        <p>
                            You can change the spin duration using the
                            slider.
                        </p>

                        <p>
                            Turn on Eliminate Winner if you want the
                            selected option removed after each spin.
                        </p>

                        <button onClick={() => setShowHelp(false)}>
                            Got it
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}