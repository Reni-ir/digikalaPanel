import { useMutation } from "@tanstack/react-query"
import { checkAuthStatus, CheckPhoneNumber, Login } from "../api/auth.api"
import { useNavigate } from "@tanstack/react-router"

export const useAuth =() => {
    const navigate = useNavigate();
    const checkNumberMutation = useMutation({
      mutationFn: (number: string) => CheckPhoneNumber(number),
    });

    const LoginMutation = useMutation({
      mutationFn: ({number,password}:{number: string , password: string}) => Login(number, password),
      onSuccess: (data) => {
        if (data.success) navigate({ to: "/profile" });
      },
    });

    const  IsLoginMutation = useMutation({
        mutationFn : () => checkAuthStatus(),
        onSuccess : (data) => !data.success && navigate({to : "/"}),
        onError : () => navigate({to : "/"})
    })

    return {checkNumberMutation , LoginMutation , IsLoginMutation};
}