import { createFileRoute, Link, redirect } from '@tanstack/react-router'
import { Heading } from '../../components/ui/heading';
import Processing from "../../assets/status-processing.svg"
import returned from "../../assets/status-returned.svg"
import delivered from "../../assets/status-delivered.svg"
import { checkAuthStatus } from '../../api/auth.api';
import { useUser } from '../../hooks/useUser';
import { useOrder } from '../../hooks/useOrders';
export const Route = createFileRoute('/profile/')({
  component: RouteComponent,
  beforeLoad : async() => {
    try {
      await checkAuthStatus();

    }catch (error) {
      console.log(error);
      throw redirect({to : "/"});

    }

  }
})
const ORDER_STATUS_ITEMS = [
  {
    id: "current",
    title: "جاری",
    image: Processing,
    href: "/profile/orders/current",
  },
  {
    id: "delivered",
    title: "تحویل شده",
    image: delivered,
    href: "/profile/orders/delivered",
  },
  {
    id: "returned",
    title: "مرجوع شده",
    image: returned,
    href: "/profile/orders/returned",
  },
] as const;





function RouteComponent() {
const {profile} = useUser();

const {summery} = useOrder();

console.log(summery.data);


  return (
    <>
      <div className="userOrders w-full border border-stone-300 rounded-lg p-4 flex flex-col gap-y-8 ">
        <div className="userOrder_top ">
          <Heading title='سفارش های من ' url='/profile/orders' /> 
          
          
        </div>
        <div className='grid grid-cols-3 grid-rows-1 divide-x divide-stone-300'>
          {ORDER_STATUS_ITEMS.map((status)=> {
            return (
              <Link key={status.id} to ={status.href} className="flex items-center justify-center gap-2">
                <div className="flex items-center justify-center">
                  <img src={status.image} width={50} height={50} />
                </div>
                <div className="flex flex-col gap-1">
                  <span className='after:content-["سفارش"] font-irNumYekan after:text-sm flex items-center gap-2 font-bold '>
                    2
                  </span>
                  <span className='text-xs'>{status.title}</span>
                </div>
              </Link>
            );
          })}


        </div>
      </div>
    </>
  );
}
