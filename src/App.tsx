import BottomText from "./layout/BottomText";
import Chapters from "./layout/Chapters/Chapters";
import Characters from "./layout/Characters/Characters";
import FanArts from "./layout/FanArts/FanArts";
import Introduction from "./layout/Introduction/Introduction";
import NavBar from "./layout/NavBar/NavBar";
import Loading from "./Loading";
import Seo from "./shared/components/Seo";

function App() {
  return (
    <>
      <Seo />
      <Loading />
      <NavBar />
      <Introduction />
      <Characters />
      <Chapters />
      <FanArts />

      <BottomText />
    </>
  );
}

export default App;
