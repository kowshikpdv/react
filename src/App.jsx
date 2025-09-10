const color1={
  backgroundColor:"red",
}
const color2={
  backgroundColor:"green",
}
const color="pink";

let    style ="";

if (color === "pink"){
  style = color1;
}else{
  style = color2 ;

}



export default function App() {
  return (
    <ul style={style}>
      <li>Improve the videophone</li>
      <li>Prepare aeronautics lectures</li>
      <li>Work on the alcohol-fuelled engine</li>
    </ul>
  );
}