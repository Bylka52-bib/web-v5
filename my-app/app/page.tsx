import Image from "next/image";
import localFont from "next/font/local";

const onestregular = localFont({
  src: "../public/fonts/Onest-Regular.ttf",
});

const onestbold = localFont({
  src: "../public/fonts/Onest-Bold.ttf",
});

const gogol = localFont({
  src: "../public/fonts/gogol_regular.otf",
});

export default function Home() {
  return (
    <div className='bg-gradient-to-r from-[#ff8c1a] to-[#ffcc33] min-h-246.5 flex justify-center items-end'>
      <div className=" absolute">
        <img src="/sharpei 1.svg" alt="Доктор Тома" />
      </div>
      <div className="flex z-10 text-center flex-col">
        <span className={`${onestbold.className} text-white text-[56px]`}>Доктор Тома — ветеринарная<br/>клиника <span className={`${gogol.className}`}>безусловной любви</span></span>
        <span className={`${onestregular.className}  text-white text-[24px] opacity-90`}>Полный спектр услуг: от диагностики и лечения, до медицинского сопровождения питомцев разного вида и возраста</span>
        <button className=" bg-[#496937] rounded-[14px] flex items-  center px-5 py-7 "><img src="/paws 1.svg" alt="" /><span>ЗАПИСАТЬСЯ НА ПРИЕМ</span></button>
      </div>
    </div>
  );
}

