const image = document.getElementById("raster-image");
const position = Math.floor(Math.random() * 4);

if (position === 0) {
  image.style.placeSelf = "start start"; // 左上
} else if (position === 1) {
  image.style.placeSelf = "start end";   // 右上
} else if (position === 2) {
  image.style.placeSelf = "end start";   // 左下
} else {
  image.style.placeSelf = "end end";     // 右下
}