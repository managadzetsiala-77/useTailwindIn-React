import React from "react";
import Button from "./button";
const Main = () => {
  return (
    <main className="flex flex-col gap-12 items-center py-8 ">
      <div className="flex flex-col gap-4 items-center">
        <h1 className="w-80 text-center justify-start text-zinc-600 text-3xl font-semibold font-['Bai_Jamjuree_SemiBold">
          A history of everything you copy
        </h1>
        <p className="w-80 text-center justify-start text-gray-400 text-base font-normal font-['Bai_Jamjuree'] leading-6 tracking-tight">
          Clipboard allows you to track and organize everything you copy.
          Instantly access your clipboard on all your devices.
        </p>
      </div>
      <div className="flex flex-col gap-8 mb-40">
      <Button param="greenBtn">Download for Mac</Button>
      <Button param="vaioletBtm">Download for iOS </Button>
      </div>
      <div>
        <h3 className="w-80 text-center justify-start text-zinc-600 text-3xl font-semibold font-['Bai_Jamjuree_SemiBold">Keep track of your snippets</h3>
        <p className="w-80 text-center justify-start text-gray-400 text-base font-normal font-['Bai_Jamjuree'] leading-6 tracking-tight">Clipboard instantly stores any item you copy in the cloud, meaning you can access your snippets immediately on all your devices. Our Mac and iOS apps will help you organize everything.</p>
      </div>
      <div>
        <img className="w-80 h-60" src="images/image-computer.png" alt="computer" />
        <div className="flex flex-col gap-10 mt-14.5 mb-46">
           <div>
            <h3 className="w-80 text-center justify-start text-zinc-600 text-2xl font-semibold font-['Bai_Jamjuree_SemiBold">Quick Search</h3>
            <p className="w-80 text-center justify-start text-gray-400 text-base font-normal font-['Bai_Jamjuree'] leading-6 tracking-tight">Easily search your snippets by content, category, web address, application, and more.</p>
            </div>    
            <div>
            <h3 className="w-80 text-center justify-start text-zinc-600 text-2xl font-semibold font-['Bai_Jamjuree_SemiBold">iCloud Sync</h3>
            <p className="w-80 text-center justify-start text-gray-400 text-base font-normal font-['Bai_Jamjuree'] leading-6 tracking-tight">Instantly saves and syncs snippets across all your devices.</p>
            </div>  
            <div>
            <h3 className="w-80 text-center justify-start text-zinc-600 text-2xl font-semibold font-['Bai_Jamjuree_SemiBold">Complete History</h3>
            <p className="w-80 text-center justify-start text-gray-400 text-base font-normal font-['Bai_Jamjuree'] leading-6 tracking-tight">Retrieve any snippets from the first moment you started using the app.</p>
           
            </div>  
        </div>
      </div>
      <div>
        <h3 className="w-80 text-center justify-start text-zinc-600 text-3xl font-semibold font-['Bai_Jamjuree_SemiBold']">Access Clipboard Anywhere</h3> 
        <p className="w-80 text-center justify-start text-gray-400 text-base font-normal font-['Bai_Jamjuree'] leading-6 tracking-tight mb-16 mt-4.5">Whether you’re on the go, or at your computer, you can access all your Clipboard snippets in a few simple clicks.</p>
        <img className="w-77.75 h-45.25" src="images/image-devices.png" alt="image-devices" />
      </div>
      <div>
      <h3 className="w-80 text-center justify-start text-zinc-600 text-3xl font-semibold font-['Bai_Jamjuree_SemiBold']">Supercharge your workflow</h3>
      <p className="w-80 text-center justify-start text-gray-400 text-base font-normal font-['Bai_Jamjuree'] leading-6 tracking-tight">We’ve got the tools to boost your productivity.</p>
      </div>
       <div className="flex flex-col gap-14">

       <div className="flex flex-col items-center ">
                <img className="w-11 h-10 " src="images/icon-blacklist.svg" alt="blacklist" />
                <h4 className="w-80 text-center justify-start text-zinc-600 text-3xl font-semibold font-['Bai_Jamjuree_SemiBold'] mt-10 mb-4.5">Create blacklists</h4>
                <p className="w-80 text-center justify-start text-gray-400 text-base font-normal font-['Bai_Jamjuree'] leading-6 tracking-tight">Ensure sensitive information never makes its way to your clipboard by excluding certain sources.</p>
                </div>
                <div className="flex flex-col items-center ">
                <img className="w-9 h-8 " src="images/icon-text.svg" alt="blacklist" />
                <h4 className="w-80 text-center justify-start text-zinc-600 text-3xl font-semibold font-['Bai_Jamjuree_SemiBold'] mt-10 mb-4.5">Create blacklists</h4>
                <p className="w-80 text-center justify-start text-gray-400 text-base font-normal font-['Bai_Jamjuree'] leading-6 tracking-tight">Ensure sensitive information never makes its way to your clipboard by excluding certain sources.</p>
                </div>
                <div className="flex flex-col items-center ">
                <img className="w-[49.61] h-[31.89] " src="images/icon-preview.svg" alt="blacklist" />
                <h4 className="w-80 text-center justify-start text-zinc-600 text-3xl font-semibold font-['Bai_Jamjuree_SemiBold'] mt-10 mb-4.5">Create blacklists</h4>
                <p className="w-80 text-center justify-start text-gray-400 text-base font-normal font-['Bai_Jamjuree'] leading-6 tracking-tight">Ensure sensitive information never makes its way to your clipboard by excluding certain sources.</p>
                </div>


       </div>



    </main>
  );
};

export default Main;
