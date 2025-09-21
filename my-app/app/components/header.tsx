import React from "react";
import Image from "next/image";
import localFont from "next/font/local";

const onestregular = localFont({
  src: "../../public/fonts/Onest-Regular.ttf",
});

const header = () => {
    return (
    <header className="w-full bg-white rounded-b-4xl absolute ">
      <div className="flex items-end justify-between px-5 py-7">
        <div className="flex">
          <Image src="/logo.png" width={254} height={54} alt="Доктор Тома" />
        </div>
        <div className="flex flex-col">
          <span className={`${onestregular.className} text-gray-500 text-[10px]`}>Работаем круглосуточно</span>
          <span className={`${onestregular.className} text-black`}>
            Подольск, ул. Чайковского, 48А
          </span>
        </div>
        <div className={`${onestregular.className} text-black`}>
            +7 (956) 6796 43 66
        </div>
        <div className="p-2 rounded-lg">
            <Image src="/BurgerMenu.svg" width={35} height={14} alt="Доктор Тома" />
          </div>
      </div>
    </header>
  );
};

export default header;