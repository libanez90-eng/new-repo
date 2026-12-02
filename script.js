//SCRIPT SE ENCARGA DE ENSAMBLAR LAS DISTINTAS PIEZAS
import Square from "./Square.js";

const buttonSquare = document.querySelector(".button-square");
const container = document.querySelector(".container");
const squareColor = document.querySelector(".square-color");

buttonSquare.addEventListener("click", () => {
  let customColor = squareColor.value;
  const square = new Square(customColor, 400);
  container.append(square.generateSquare());
});
//Quiero un cuadrado color Rojo
//Quiero un cuadrado color Verde
