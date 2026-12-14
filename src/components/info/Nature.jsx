import Breadcrumb from "./Breadcrumb";
import InfoTemplate from "./InfoTemplate";

const Nature = () => {
  return (
    <>
      <Breadcrumb parent="Ciekawostki" parentUrl="/trivia" name="Przyroda na trasie" />
      <InfoTemplate>
        Sekcja powstanie w przyszłości, nie od razu Rzym spalono. :)
      </InfoTemplate>
   </>
 );
};

export default Nature;