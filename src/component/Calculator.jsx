import React from "react";

const Calculator = () => {
  const [display, setDisplay] = React.useState("0");
  const [previousValue, setPreviousValue] = React.useState(null);
  const [operator, setOperator] = React.useState(null);
  const handleNumbers = (num) => {
    setDisplay(display === "0" ? String(num) : display + String(num));
  };

  const hanldeOperator = (opt) => {
    setPreviousValue(display);
    setOperator(opt);
    setDisplay("0");
  };

  const handleClaculate = () => {
    if (!previousValue || !operator) return;
    const a = parseFloat(previousValue);
    const b = parseFloat(display);
    switch (operator) {
      case "+":
        setDisplay(String(a + b));
        break;

      case "-":
        setDisplay(String(a - b));
        break;
      case "*":
        setDisplay(String(a * b));
        break;
      case "/":
        setDisplay(String(a / b));
        break;
    }
  };
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        width: "100%",
      }}
    >
      <div
        style={{
          height: "70%",
          borderRadius: "12px",
          width: "30%",
          display: "flex",
          flexDirection: "column",
          boxShadow:
            "0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)",
        }}
      >
        <div
          style={{
            borderRadius: "12px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "20%",
          }}
        >
          <input
            style={{
              padding: "12px",
              width: "80%",
              outline: "none",
              fontSize: "30px",
              borderRadius: "12px",
              border: "none",
            }}
            value={display}
            placeholder="calculate ..."
            type="text"
            readOnly
          />
        </div>
        <div
          style={{
            height: "80%",
            padding: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <div
            style={{
              height: "20%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
            }}
          >
            {["7", "8", "9"].map((num) => (
              <button
                onClick={() => handleNumbers(num)}
                style={{ width: "20%", height: "100%" }}
                key={num}
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => hanldeOperator("/")}
              style={{ width: "20%", height: "100%" }}
            >
              /
            </button>
          </div>
          <div
            style={{
              height: "20%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
            }}
          >
            {["4", "5", "6"].map((num) => (
              <button
                onClick={() => handleNumbers(num)}
                style={{ width: "20%", height: "100%" }}
                key={num}
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => hanldeOperator("*")}
              style={{ width: "20%", height: "100%" }}
            >
              *
            </button>
          </div>
          <div
            style={{
              height: "20%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
            }}
          >
            {["1", "2", "3"].map((num) => (
              <button
                onClick={() => handleNumbers(num)}
                style={{ width: "20%", height: "100%" }}
                key={num}
              >
                {num}
              </button>
            ))}
            <button
              onClick={() => hanldeOperator("-")}
              style={{ width: "20%", height: "100%" }}
            >
              -
            </button>
          </div>
          <div
            style={{
              height: "20%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <button
              onClick={() => handleNumbers("0")}
              style={{ width: "20%", height: "100%" }}
            >
              0
            </button>
            <button
              onClick={() => hanldeOperator("+")}
              style={{ width: "20%", height: "100%" }}
            >
              +
            </button>

            <button
              onClick={() => setDisplay("0")}
              style={{ width: "20%", height: "100%" }}
            >
              C
            </button>

            <button
              onClick={handleClaculate}
              style={{ width: "20%", height: "100%" }}
            >
              =
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
