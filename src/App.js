import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("0");
  const [numeroAnterior, setNumeroAnterior] = useState(null);
  const [operacao, setOperacao] = useState(null);
  const [novoNumero, setNovoNumero] = useState(false);

  // Adiciona números ao display
  const adicionarNumero = (numero) => {
    if (novoNumero) {
      setDisplay(numero);
      setNovoNumero(false);
    } else {
      setDisplay(display === "0" ? numero : display + numero);
    }
  };

  // Adiciona ponto decimal
  const adicionarDecimal = () => {
    if (novoNumero) {
      setDisplay("0.");
      setNovoNumero(false);
    } else if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  // Escolhe a operação
  const escolherOperacao = (op) => {
    setNumeroAnterior(parseFloat(display));
    setOperacao(op);
    setNovoNumero(true);
  };

  // Realiza o cálculo
  const calcular = () => {
    if (numeroAnterior === null || operacao === null) {
      return;
    }

    const numeroAtual = parseFloat(display);
    let resultado;

    switch (operacao) {
      case "+":
        resultado = numeroAnterior + numeroAtual;
        break;

      case "-":
        resultado = numeroAnterior - numeroAtual;
        break;

      case "*":
        resultado = numeroAnterior * numeroAtual;
        break;

      case "/":
        if (numeroAtual === 0) {
          setDisplay("Erro");
          setNumeroAnterior(null);
          setOperacao(null);
          return;
        }

        resultado = numeroAnterior / numeroAtual;
        break;

      default:
        return;
    }

    setDisplay(String(resultado));
    setNumeroAnterior(null);
    setOperacao(null);
    setNovoNumero(true);
  };

  // Limpa a calculadora
  const limpar = () => {
    setDisplay("0");
    setNumeroAnterior(null);
    setOperacao(null);
    setNovoNumero(false);
  };

  return (
    <div className="calculadora">
      <div className="display">
        {display}
      </div>

      <div className="botoes">

        <button
          className="botao-limpar"
          onClick={limpar}
        >
          C
        </button>

        <button onClick={() => escolherOperacao("/")}>
          ÷
        </button>

        <button onClick={() => escolherOperacao("*")}>
          ×
        </button>

        <button onClick={() => escolherOperacao("-")}>
          −
        </button>

        <button onClick={() => adicionarNumero("7")}>
          7
        </button>

        <button onClick={() => adicionarNumero("8")}>
          8
        </button>

        <button onClick={() => adicionarNumero("9")}>
          9
        </button>

        <button onClick={() => escolherOperacao("+")}>
          +
        </button>

        <button onClick={() => adicionarNumero("4")}>
          4
        </button>

        <button onClick={() => adicionarNumero("5")}>
          5
        </button>

        <button onClick={() => adicionarNumero("6")}>
          6
        </button>

        <button
          className="botao-igual"
          onClick={calcular}
        >
          =
        </button>

        <button onClick={() => adicionarNumero("1")}>
          1
        </button>

        <button onClick={() => adicionarNumero("2")}>
          2
        </button>

        <button onClick={() => adicionarNumero("3")}>
          3
        </button>

        <button
          className="botao-zero"
          onClick={() => adicionarNumero("0")}
        >
          0
        </button>

        <button onClick={adicionarDecimal}>
          .
        </button>

      </div>
    </div>
  );
}

export default App;