import SectionText from "../../shared/utils/SectionText";
import { useTranslation } from "react-i18next";

export default function FanArts() {
  const { t } = useTranslation();

  return (
    <section className="w-full ">
      <div className="w-full md:items-end items-end pb-3 justify-center flex md:h-40 h-35 md:pb-10">
        <SectionText text="Fan Arts" />
      </div>
      <div className="w-full text-center text-lg opacity-70 px-5 md:px-0">
        <p>{t("stillInDevelopment")}</p>
      </div>

      <div className="w-full h-svh">
        <img
          src="/layout/fanArts/underConstruction.png"
          alt={t("stillInDevelopment")}
          className="w-full h-full md:object-fit object-cover"
        />
      </div>
    </section>
  );
}
