import { createFileRoute, redirect } from "@tanstack/react-router";
import logo from "../assets/logo.svg";
import { useRef, useState } from "react";
import PassStep from "../components/auth/passStep";
import { useAuth } from "../hooks/useAuth";
import { checkAuthStatus } from "../api/auth.api";
export const Route = createFileRoute("/")({
  component: RouteComponent,
  beforeLoad : async() => {
    try {
      const res = await checkAuthStatus();
      if (res.success)  return redirect({ to: "/profile" });
    }catch{
      console.log("welcome to digikala login")
    }
  }
});

function RouteComponent() {
  const numRef = useRef<HTMLInputElement>(null)
  const [step, setStep] = useState(1);
  const {checkNumberMutation} = useAuth();

  





  return (
    <div className="min-w-dvw min-h-dvh  flex items-center justify-center ">
      <div className="w-full md:w-99 md:min-w-99 min-h-97.5 p-8 border border-stone-300 rounded-sm flex flex-col justify-between relative   ">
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
                name="number"
                placeholder="شماره موبایل یا پست الکترونیک"
                className="py-3 px-2 border border-stone-300 text-xs focus:outline-0 w-full rounded-lg "
              />
              <button
              disabled = {checkNumberMutation.isPending}
                onClick={() => checkNumberMutation.mutate(numRef.current?.value ?? '' , {
                  onSuccess : (data) => data.success && setStep(step+1) 
                })}
                className="flex items-center disabled:opacity-50 justify-center bg-(--primary) w-full  py-3 rounded-lg text-white text-sm font-bold "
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
        {step === 2 && <PassStep setStep={setStep} num={numRef.current?.value as string} />}
      </div>
    </div>
  );
}
