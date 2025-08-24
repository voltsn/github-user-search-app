type Theme = "DARK" | "LIGTH";

export default function Header(props:  {theme: Theme}) {
  console.log(props.theme);
  return (
    <header>
      <p>devfinder</p>
      <p>{props.theme}</p>
    </header>
  )
}
