import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

type Props = {
    title : string ,
    url : string ,

}
export const Heading = (props : Props) => {
    return (
      <div className="flex items-center justify-between">
        <span className='text-sm py-2 font-bold relative after:content-[""] after:absolute after:bg-(--primary) after:w-[80%] after:bottom-0 after:h-[2.5px] after:right-0  '>
          {props.title}
        </span>
        <Link
          to={props.url}
          className="flex gap-2 text-xs items-center text-sky-800"
        >
          <span>مشاهده همه </span>
          <ArrowLeft size={16} />
        </Link>
      </div>
    );
}