class Square {
  constructor(color, size) {
    this._color = color;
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
