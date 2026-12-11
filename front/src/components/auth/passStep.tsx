import { useMutation } from "@tanstack/react-query";
import { useRef, type Dispatch, type SetStateAction } from "react";
import { authenticate } from "../../api/auth.api";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";

export default function PassStep({
  setStep,
  num,
}: {
  setStep: Dispatch<SetStateAction<number>>;
  num: string;
}) {
  const passRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const authMutation = useMutation({
    mutationFn: () => {
      const pass = passRef.current?.value as string;
      const data = authenticate(num, pass);
      return data;
    },
    onSuccess: (data) => {
        if(data.success) navigate({to : "/profile"});
    },
  });
  return (
    <>
      <a
        onClick={() => setStep(1)}
        className=" inline-flex absolute top-4 text-xs items-center right-3 cursor-pointer"
      >
        <ChevronRight size={14} />
        <span>بازگشت</span>
      </a>

      <div className="bodyLogin flex flex-col gap-4  ">
        <h2 className="font-semibold text-sm ">رمز ورود را وارد نمایید</h2>

        <span className="text-xs text-stone-500 font-[irNumYekan]">
          رمز ورود برای حساب {num} وارد نمایید
        </span>

        <div className="flex flex-col gap-2">
          <input
            ref={passRef}
            type="password"
            name="pass"
            className="py-3 px-2 border border-stone-300 text-xs focus:outline-0 w-full rounded-lg "
          />

          <button
            onClick={() => authMutation.mutate()}
            disabled={authMutation.isPending}
            className="cursor-pointer flex items-center justify-center bg-(--primary) w-full  py-3 rounded-lg text-white text-sm font-bold mt-4 "
          >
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
    </>
  );
}
