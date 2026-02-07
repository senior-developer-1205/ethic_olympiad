import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

const Heat: React.FC = () => {
  const router = useRouter();
  const [isFlipping, setIsFlipping] = useState(false);
  const [result, setResult] = useState<"HEADS" | "TAILS" | undefined>(
    undefined
  );

  useEffect(() => {
    if (isFlipping) {
      setTimeout(() => {
        setIsFlipping(false);
        setResult(Math.random() > 0.5 ? "HEADS" : "TAILS");
      }, 2000);
    }
  }, [isFlipping]);

  return (
    <div className="flex flex-col gap-8 items-center justify-center m-auto min-w-[450px]">
      <div className="flex flex-col justify-center items-center gap-8">
        <div className={`w-40 h-40 ${isFlipping ? "rise" : ""}`}>
          <div
            className={`coin ${
              isFlipping ? "flipping" : ""
            } transform transition-transform duration-700`}
          >
            <div className="coin-inner">{result}</div>
          </div>
        </div>
        <div className="flex gap-4">
          {result && (
            <button
              className="red text-sm py-1 px-4 self-end font-normal"
              onClick={() => setResult(undefined)}
            >
              Reset
            </button>
          )}
          <button
            className="green text-xl py-1 px-4 font-normal"
            onClick={() =>
              result
                ? router.push(`${router.asPath}/round1`)
                : setIsFlipping(true)
            }
          >
            {result ? "Start Heat" : "Flip The Coin!"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Heat;
