import {QueryClient} from "@tanstack/react-query";

export const queryClient = new QueryClient({
    defaultOptions : {
        queries : {
            staleTime : 1000 * 60 * 5,
            gcTime : 1000 * 60 * 10 ,
            retry : 2 ,
            refetchOnWindowFocus : false , 
        }
    }
})

/* 
staleTime : مدت زمان تازه محسول شدن دیتا 
gcTime: مدت نگهداری دیتا غیر فعال در کش 
retry:  تعداد تلاش مجدد در صورت خطا 
refetchOnWindowfocus: دریافت مجدد دیتا قدیمی هنگام بازگشت به صفحه 
*/