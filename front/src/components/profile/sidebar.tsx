import { Link } from "@tanstack/react-router"
import {Edit2 } from "lucide-react"
import { ACCOUNT_ASSETS } from "../../constants/profile/accountAssets";
import { SIDEBAR_ITEM } from "../../constants/profile/sidebarItem";
import { useUser } from "../../hooks/useUser";
import { Fragment } from "react";



export const Sidebar = () => {
const {profile} = useUser();
    return (
      <div className="flex flex-col border border-stone-300 rounded-lg  ">
        <div className="flex flex-col gap-4 px-8 py-4 ">
          {/* ===START: PROFILE DETAIL=== */}
          <div className="flex justify-between items-center  ">
            <div className="flex flex-col gap-2">
              <span className="font-bold">
               {profile.data?.fullname}
                </span>
              <span className="font-irNumYekan">{profile.data?.phone}</span>
            </div>
            <div className="flex">
              <Link className="text-sky-600" to={"/profile/edit"}>
                <Edit2 />
              </Link>
            </div>
          </div>
          {/* ===START: PROFILE ASSETS=== */}
          <div className="flex flex-col gap-8 mt-8  ">
            {ACCOUNT_ASSETS.map((item , index) => {
              return (
                <div key={index} className="flex justify-between w-full ">
                  <span className="text-sm">{item.title}</span>
                  <span className="flex items-center text-xs font-bold gap-2">
                    <span>-</span>
                    {item.unit}
                  </span>
                </div>
              );
            })}
          </div>

          <hr className="text-stone-200" />

          {/* ===START: SIDEBAR ITEM,MENU ITEM */}
          <div className="flex flex-col gap-4">
            {SIDEBAR_ITEM.map((item,index) => {
                const Icon = item.icon;
              return (
                <Fragment key={item.href}>
                  <Link
                    activeProps={{
                      className:
                        " before:w-1 before:bg-(--primary) before:absolute before:h-9 before:-right-8 before:rounded-tl-full before:rounded-bl-full   ",
                    }}
                    activeOptions={{ exact: true }}
                    to={item.href}
                    className="menuItem relative flex items-center justify-start gap-x-4 h-full w-full"
                  >
                    <Icon className="text-stone-600 " strokeWidth={1} />
                    <span className="text-sm font-bold">{item.title}</span>
                  </Link>
                  {index !== SIDEBAR_ITEM.length - 1 ? (
                    <hr className="text-stone-200" />
                  ) : (
                    " "
                  )}
                </Fragment>
              );
})}

            
          </div>
        </div>
      </div>
    );
}