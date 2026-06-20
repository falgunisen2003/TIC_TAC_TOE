import type { SquareValue } from "./types";

interface SquareProps {
  value: SquareValue;
  onClick: () => void;
}

function Square({ value, onClick }: SquareProps) {
  return (
    <button className="box" onClick={onClick}>
      {value}
    </button>
  );
}

export default Square;
