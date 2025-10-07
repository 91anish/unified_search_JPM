import { ThemeProvider } from "../ThemeProvider";
import { Header as HeaderComponent } from "../Header";

export default function Header() {
  return (
    <ThemeProvider>
      <HeaderComponent />
    </ThemeProvider>
  );
}
