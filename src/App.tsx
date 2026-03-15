import NavBar from "./layout/NavBar/NavBar";
import { useTranslation } from "react-i18next";

function App() {
  const { t } = useTranslation();

  return (
    <>
      <NavBar />
    </>
  );
}

export default App;
