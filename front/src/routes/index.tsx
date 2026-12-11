import { createFileRoute } from '@tanstack/react-router'
import logo from "../assets/logo.svg"
import { useRef, useState } from 'react';
import {ChevronLeft } from 'lucide-react';
import { useCountdown } from '../hooks/useCountdown';
import { useMutation } from '@tanstack/react-query';
import axios from "axios";
export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  const numRef = useRef<HTMLInputElement>(null);
  const { seconds, isFinished } = useCountdown(180);
  const [step, setStep] = useState(1);

  // function handleSubmit() {
  //   console.log(numRef?.current.value);
  // }
  const handleSubmit =async () => {
    try {
      const number = numRef?.current?.value as string;
     const res = await axios.post(
       "http://localhost/digikala/index.php",
       { number },
       {
         headers: {
           "Content-Type": "application/x-www-form-urlencoded",
         },
       },
     );
      console.log(res.data);

    }catch{
      console.log("test")

    }

  }
  return (
    <div className="min-w-dvw min-h-dvh  flex items-center justify-center ">
      <div className="w-full md:w-99 md:min-w-99 min-h-97.5 p-8 border border-stone-300 rounded-sm flex flex-col justify-between   ">
        <header className="flex justify-center items-center">
          <img
            src={logo}
            alt="digikalalogo"
            className="text-center"
            width={162}
            height={25}
          />
        </header>

        {/* step_one */}
        {step === 1 && (
          <div className="bodyLogin flex flex-col gap-4  ">
            <h2 className="font-semibold text-sm ">
              ورود یا ثبت نام در دیجی کالا{" "}
            </h2>

            <span className="text-xs text-stone-500">
              لطفا شماره موبایل یا ایمیل خود را وارد کنید{" "}
            </span>

            <div className="flex flex-col gap-2">
              <input
                ref={numRef}
                type="text"
                placeholder="شماره موبایل یا پست الکترونیک"
                className="py-3 px-2 border border-stone-300 text-xs focus:outline-0 w-full rounded-lg "
              />
              <button
                onClick={handleSubmit}
                className="flex items-center justify-center bg-(--primary) w-full  py-3 rounded-lg text-white text-sm font-bold "
              >
                {" "}
                ورود به دیجی کالا{" "}
              </button>
            </div>

            <footer className="w-full flex items-center justify-center ">
              <span className="text-[11px] text-center text-stone-500 w-full text-nowrap ">
                ورود شما به معنای پذیرش شرایط دیجی‌کالاوقوانین حریم‌خصوصی است
              </span>
            </footer>
          </div>
        )}
        {/* step_two */}
        {step === 2 && (
          <div className="bodyLogin flex flex-col gap-4  ">
            <h2 className="font-semibold text-sm ">کد تایید را وارد کنید </h2>

            <span className="text-xs text-stone-500 font-[irNumYekan]">
              کد تایید برای شماره 09234234234 پیامک شد
            </span>

            <div className="flex flex-col gap-2">
              <input
                type="text"
                className="py-3 px-2 border border-stone-300 text-xs focus:outline-0 w-full rounded-lg "
              />
              <a className="flex gap-1 items-center text-xs text-sky-500">
                <span>ورود با رمز عبور </span>
                <ChevronLeft size={14} />
              </a>
              {isFinished ? (
                <a href="#" className="text-sky-500 text-xs text-center">
                  دریافت مجدد کد
                </a>
              ) : (
                <span className="text-xs text-center font-[irNumYekan]">
                  {seconds} مانده تا دریافت مجدد کد{" "}
                </span>
              )}

              <button className="flex items-center justify-center bg-(--primary) w-full  py-3 rounded-lg text-white text-sm font-bold mt-4 ">
                {" "}
                تایید
              </button>
            </div>

            <footer className="w-full flex items-center justify-center ">
              <span className="text-[11px] text-center text-stone-500 w-full text-nowrap ">
                ورود شما به معنای پذیرش شرایط دیجی‌کالاوقوانین حریم‌خصوصی است
              </span>
            </footer>
          </div>
        )}
      </div>
    </div>
  );
}
