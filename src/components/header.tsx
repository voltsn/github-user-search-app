interface HeaderProps {
  theme: string,
  onThemeSwitch: () => void
};

export default function Header(props: HeaderProps) {
  const {theme, onThemeSwitch} = props;

  let themeLabel
  switch (theme) {
    case "dark":
      themeLabel = (<p>{"dark"}</p>)
      break;
    case "light":
      themeLabel = (<p>{"light"}</p>)
      break;
    default:
      themeLabel = (<p>{"theme switcher"}</p>)
  };

  return (
    <header>
      <p>devfinder</p>
      <button onClick={onThemeSwitch}>{themeLabel}</button>
    </header>
  )
}
