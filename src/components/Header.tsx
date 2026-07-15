import { useEffect, useState } from "react";
import "../styles/Header.css";
import { Moon, CircleHelp } from "lucide-react";
export default function (){
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
        setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
        window.removeEventListener("scroll", handleScroll);
        };
    }, []);
    return(
        <header className={`header ${scrolled ? "glass" : ""}`}>
            <div className="logo">
                <h2>SpinDecision</h2>
            </div>

            <nav>
                <a href="#">Home</a>
            </nav>

            <div className="icons">
                <button>
                    <Moon size={18}/>
                </button>
                
                <button>
                    <CircleHelp size={18}/>
                </button>
            </div>
        </header>

    );
}