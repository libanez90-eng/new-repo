const colors = {
  rojo: "red",
  azul: "blue",
  verde: "green",
  amarillo: "yellow",
  negro: "black",
  blanco: "white",
  naranja: "orange",
  rosa: "pink",
  morado: "purple",
  gris: "gray",
  café: "brown",
  cyan: "cyan",
  red: "red",
};

//Discernir lo que realmente se necesita (IA no puede)

class Square {
  constructor(color, size) {
    this._color = colors[color];
    this._size = size;
  }

  _getTemplate() {
    //CLONAR EL CUADRADO DEL TEMPLATE
    const square = document
      .querySelector("#template")
      .content.querySelector(".square")
      .cloneNode(true);

    return square;
  }

  generateSquare() {
    this._element = this._getTemplate();
    this._element.style.backgroundColor = this._color;
    this._element.style.width = `${this._size}px`;
    this._element.style.height = `${this._size}px`;
    this._squareButton = this._element.querySelector(".square__button");
    this._squareButton.addEventListener("click", () => {
      console.log(this._color);
    });
    return this._element;
  }
}

export default Square;

//Analizr un objeto cotidiano y describir sus propiedades y métodos.
//Objeto: Guitarra
//Propiedades:
//- Tipo de guitarra (eléctrica, acústica, clásica)
//- Marca
//- Color
//- Número de cuerdas
//- Material del cuerpo
//Métodos:
//- Tocar acordes
//- Afinar cuerdas
//- Cambiar cuerdas
//- Ajustar el volumen (si es eléctrica)
//- Cambiar pastillas (si es eléctrica)
//Funcionalidades:
//- Permite tocar música
//- Permite practicar y mejorar habilidades musicales
//- Permite componer canciones
//- Permite presentaciones en vivo
