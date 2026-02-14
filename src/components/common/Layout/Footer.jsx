import ShinyText from "@/components/common/ui/ShinyText";
import BlurText from "@/components/common/ui/BlurText";

const Footer = () => {
  return (
    <footer className="w-full bg-white px-6">
      <div className="border-t px-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400 mx-auto py-4">
        
        <div className="text-left text-base font-medium">
          <ShinyText text={`© ${new Date().getFullYear()} Logo. All rights reserved.`} />
        </div>

        <div className="flex gap-6 mt-3 md:mt-0 text-base font-medium">
          <BlurText text="Facebook" />
          <BlurText text="Twitter" />
          <BlurText text="LinkedIn" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
