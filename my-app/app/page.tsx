import Image from "next/image";
import localFont from "next/font/local";

const onestregular = localFont({
  src: "../public/fonts/Onest-Regular.ttf",
});

const onestmedium = localFont({
  src: "../public/fonts/Onest-Medium.ttf",
});

const onestbold = localFont({
  src: "../public/fonts/Onest-Bold.ttf",
});

const gogol = localFont({
  src: "../public/fonts/gogol_regular.otf",
});

export default function Home() {
  return (
    <>
    <div className="bg-gradient-to-r from-[#ff8c1a] to-[#ffcc33] min-h-[993px] flex justify-center items-end ">
      <div className=" absolute">
        <img src="/sharpei 1.svg" alt="Доктор Тома" />
      </div>
      <div className="flex z-10 text-center flex-col items-center gap-10 mb-[135px]">
        <span className={`${onestbold.className} text-white text-[56px] leading-[100%]`}>Доктор Тома — ветеринарная<br/>клиника <span className={`${gogol.className}`}>безусловной любви</span></span>
        <span className={`${onestregular.className}  text-white text-[24px] opacity-90 w-[521px] leading-[135%]`}>Полный спектр услуг: от диагностики и лечения, до медицинского сопровождения питомцев разного вида и возраста</span>
        <button className=" bg-[#496937] rounded-[14px] flex items-center px-[61px] py-[17.5px] justify-center gap-2.5 w-fit cursor-pointer"><img src="/paws 1.svg" alt="" /><span className={`${onestmedium.className}  text-[#FAF8F7] text-[18px]`}>ЗАПИСАТЬСЯ НА ПРИЕМ</span></button>
      </div>
    </div>
    <img className="absolute z-1000 mt-[566px] ml-[1330px] w-[115px]" src="/br.svg" alt="" />
    <div className="bg-white rounded-[20px] z-100 -mt-[75px] relative pt-10 pb-[70px] px-5 flex flex-col gap-[30px] shadow-xl/20">
      <div className="flex justify-between items-center">
        <div className={`${onestmedium.className} text-[#496937] text-[18px] border w-fit rounded-[50px] px-[20px] py-[4px]`}>
        Акции декабря
      </div>
      <div className="flex gap-[8px]">
        <div className="bg-[#6F8C5F80] opacity-50 w-fit p-[16px] rounded-[1000px]"><img src="/strelka.svg" alt="" /></div>
        <div className="bg-[#6F8C5F80] opacity-50 w-fit p-[16px] rounded-[1000px] rotate-180"><img src="/strelka.svg" alt="" /></div>
      </div>
      </div>
      <div className="flex justify-between">
        <img className="w-[470px]" src="/item.svg" alt="" />
        <img className="w-[470px]" src="/item1.svg" alt="" />
        <img className="w-[470px]" src="/item2.svg" alt="" />
      </div>
    </div>
    
    <div className=" mt-[120px] px-[20px] flex gap-[375px] items-baseline">
      <div className={`${onestmedium.className} text-[#FAF8F7E5] text-[18px] border w-fit rounded-[50px] px-[20px] py-[4px] `}>
        О клинике
      </div>
      <div className="flex flex-col gap-[40px]">
        <div className="w-[529px] flex flex-col">
          <span className={`${onestbold.className} text-white text-[48px] leading-[120%] `}>Страсть к профессии</span>
        <span className={`${gogol.className} text-white text-[50px] leading-[110%] -mt-1.5`}>и забота о животных—</span>
        <span className={`${onestbold.className} text-white text-[48px] leading-[120%] -mt-4`}>основные принципы</span>
        <span className={`${onestbold.className} text-white text-[48px] leading-[120%] -mt-3`}>нашей работы</span>
        </div>
        <span className={`${onestregular.className} text-[#FAF8F7E5] text-[24px] leading-[135%] w-[568px]`}>Наша клиника открылась в 2023 году. Специалисты клиники уделяют особое внимание профилактике хронических заболеваний и вакцинации</span>
      </div>
    </div>
    <div className=" mt-[120px] px-[20px] ">
      
    </div>
    </>
  );
}

