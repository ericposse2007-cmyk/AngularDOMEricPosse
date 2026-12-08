export function yellowSubmarine(id: string) {
  var h1 = document.getElementById(id)!;
  h1.style.color = "yellow";
}
export function changeSize(id: string, ancho: string, alto: string) {
  var tabla = document.getElementById(id)!;
  tabla.style.width = ancho;
  tabla.style.height = alto;
}
export function countWords() {
  let text = document.getElementById("lorem")!.innerHTML;
  let paraules = text.split(" ");
  alert(paraules.length + " paraules");
}
