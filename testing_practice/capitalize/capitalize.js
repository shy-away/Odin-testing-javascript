export default function capitalize(s) {
  const arr = s.split("");
  arr[0] = arr[0].toLocaleUpperCase();
  return arr.join("");
}
