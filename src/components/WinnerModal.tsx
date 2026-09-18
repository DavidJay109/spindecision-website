import "../styles/WinnerModal.css";

type WinnerModalProps = {
    winner: string;
    onClose: () => void;
};

export default function WinnerModal({
    winner,
    onClose
}: WinnerModalProps) {

    return (
        <div className="winner-overlay">

            <div className="winner-modal">

                <h2>Winner!</h2>

                <p>The wheel has decided:</p>

                <div className="winner-option">
                    {winner}
                </div>

                <button onClick={onClose}>
                    Done
                </button>

            </div>

        </div>
    );
}