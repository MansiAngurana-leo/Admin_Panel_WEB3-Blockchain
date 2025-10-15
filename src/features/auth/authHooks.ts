import { loginUser, signupUser, forgotPasswordUser, resetPasswordUser,logout } from "./authSlice";
import { useAppSelector, useAppDispatch } from "../../Hooks/index";

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

  return {
    ...auth,
    login: (data: { email: string; password: string }) => dispatch(loginUser(data)),
    signup: (data: { name: string; email: string; password: string }) => dispatch(signupUser(data)),
    forgotPassword: (data: { email: string }) => dispatch(forgotPasswordUser(data)),
    resetPassword: (data: { email: string; otp: string; newPassword: string }) =>
      dispatch(resetPasswordUser(data)),
     logout: () => dispatch(logout())
  };
};
