import React, { useState } from "react";
import "./styles.css";

function Calculator() {
  const [data, setData] = useState("");

  const display = (value) => {
    setData((prev) => prev + value);
  };

  const calculate = () => {
    try {
      setData(eval(data).toString());
    } catch {
      setData("Error");
    }
  };

  const clear = () => setData("");

  const deleteLast = () => {
    setData((prev) => prev.slice(0, -1));
  };

  return (
    <div className="calculator-page">
      <div className="calculator-wrapper">
        <input
          className="calculator-display"
          type="text"
          value={data}
          readOnly
        />

        <div className="calculator-buttons">
          <button
            className="calculator-btn calculator-red"
            onClick={clear}
          >
            AC
          </button>

          <button
            className="calculator-btn calculator-orange"
            onClick={deleteLast}
          >
            DEL
          </button>

          <button
            className="calculator-btn calculator-orange"
            onClick={() => display("/")}
          >
            ÷
          </button>

          <button
            className="calculator-btn calculator-orange"
            onClick={() => display("*")}
          >
            ×
          </button>

          <button
            className="calculator-btn"
            onClick={() => display("7")}
          >
            7
          </button>

          <button
            className="calculator-btn"
            onClick={() => display("8")}
          >
            8
          </button>

          <button
            className="calculator-btn"
            onClick={() => display("9")}
          >
            9
          </button>

          <button
            className="calculator-btn calculator-orange"
            onClick={() => display("-")}
          >
            -
          </button>

          <button
            className="calculator-btn"
            onClick={() => display("4")}
          >
            4
          </button>

          <button
            className="calculator-btn"
            onClick={() => display("5")}
          >
            5
          </button>

          <button
            className="calculator-btn"
            onClick={() => display("6")}
          >
            6
          </button>

          <button
            className="calculator-btn calculator-orange"
            onClick={() => display("+")}
          >
            +
          </button>

          <button
            className="calculator-btn"
            onClick={() => display("1")}
          >
            1
          </button>

          <button
            className="calculator-btn"
            onClick={() => display("2")}
          >
            2
          </button>

          <button
            className="calculator-btn"
            onClick={() => display("3")}
          >
            3
          </button>

          <button
            className="calculator-btn calculator-equal"
            onClick={calculate}
          >
            =
          </button>

          <button
            className="calculator-btn calculator-zero"
            onClick={() => display("0")}
          >
            0
          </button>

          <button
            className="calculator-btn"
            onClick={() => display(".")}
          >
            .
          </button>
        </div>
      </div>
    </div>
  );
}

export default Calculator;