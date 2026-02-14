import { ForgotPasswordForm } from '../../components/Auth';
import ImgRight from "../../assets/images/Login/imgRight.svg?react";
import ImgLeft from "../../assets/images/Login/imgLeft.svg?react";

const ForgotPasswordPage = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center relative overflow-hidden">
        <div className="absolute bottom-0 left-0 transform translate-y-1/4">
            <ImgLeft className="h-[60vh] w-auto" />
        </div>
        <div className="absolute bottom-0 right-0 transform translate-y-1/4">
            <ImgRight className="h-[60vh] w-auto" />
        </div>
        <div className="relative z-10 w-full max-w-md">
            <ForgotPasswordForm />
        </div>
    </div>
  );
};

export default ForgotPasswordPage;