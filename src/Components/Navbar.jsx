// import { useState } from "react";
// import { MdMenuOpen } from "react-icons/md";
// import {RiCloseLargeLine } from "react-icons/ri";

// const Navbar = () => {

//     const [isOpen, setIsOpen] = useState(false);

//     return (
//         <div className='w-full h-16 bg-none flex items-center justify-center absolute top-0 left-0 z-50'>
//             <div className="container mx-auto px-4 md:px-0">

//                 {/* desktop navbar  */}
//                 <nav className='w-full flex items-center justify-center gap-10'>

//                     <div className="md:hidden flex items-center justify-center">
//                         <a href="#home" className="font-mono text-x0.5 font-bold text-white">
//             {" "}
//             .geor<span className="text-blue-500">_ge</span>{" "}
//           </a>
//                     </div>

//                     <ul className='hidden md:flex items-center justify-center gap-10'>
//                         <li><a href="#banner" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>home</a></li>
//                         <li><a href="#about" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>about</a></li>
//                         <li><div className='trapezoid'></div></li>
//                         <li><a href="#work" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>projects</a></li>
//                         <li><a href="#contact" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>contact me</a></li>
//                     </ul>
//                     <div className="md:hidden flex items-center justify-center">
//                         <button onClick={() => setIsOpen(!isOpen)} className="text-3xl font-semibold text-white bg-noe cursor-pointer"><MdMenuOpen /></button>
//                     </div>
//                 </nav>


//                 {/* mobile navbar  */}
//                 <nav className={`md:hidden max-w-[350px] h-screen bg-[#18052d] fixed top-0 right-0  w-full flex items-center flex-col justify-center gap-10 ${isOpen ? 'translate-x-0' : 'translate-x-full'}  translate-all duration-300 ease-in-out z-50`}>


//                     <div className="md:hidden flex items-center justify-center">
//                         <button onClick={() => setIsOpen(!isOpen)} className="text-3xl font-semibold text-white bg-noe cursor-pointer"><RiCloseLargeLine /></button>
//                     </div>

//                     <ul className='flex flex-col items-center justify-center gap-10'>
//                         <li><a href="#banner" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>home</a></li>
//                         <li><a href="#about" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>about</a></li>
//                         <li><a href="#work" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>work</a></li>
//                         <li><a href="#contact" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>contact</a></li>
//                     </ul>

//                 </nav>

//             </div>
//         </div>
//     );
// };

// export default Navbar;



// import { useEffect } from "react";

// export const Navbar = ({ menuOpen, setMenuOpen }) => {
//   useEffect(() => {
//     document.body.style.overflow = menuOpen ? "hidden" : "";
//   }, [menuOpen]);
//   return (
//     <nav className="fixed top-0 w-full z-40 bg-[rgba(10, 10, 10, 0.8)] backdrop-blur-lg border-b border-white/10 shadow-lg">
//       <div className="max-w-5xl mx-auto px-4">
//         <div className="flex justify-between items-center h-16">
//           <a href="#home" className="font-mono text-xl font-bold text-white">
//             {" "}
//             .geor<span className="text-blue-500">_ge</span>{" "}
//           </a>

//           <div
//             className="w-7 h-5 relative cursor-pointer z-40 md:hidden"
//             onClick={() => setMenuOpen((prev) => !prev)}
//           >
//             &#9776;
//           </div>

//           <div className="hidden md:flex items-center space-x-8">
//             <a
//               href="#home"
//               className="text-gray-300 hove:text-white transition-colors"
//             >
//               {" "}
//               Home
//             </a>
//             <a
//               href="#about"
//               className="text-gray-300 hove:text-white transition-colors"
//             >
//               {" "}
//               About{" "}
//             </a>
//             <a
//               href="#projects"
//               className="text-gray-300 hove:text-white transition-colors"
//             >
//               {" "}
//               My Work{" "}
//             </a>
//             <a
//               href="#contact"
//               className="text-gray-300 hove:text-white transition-colors"
//             >
//               {" "}
//               Contact Me{" "}
//             </a>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };


// import { useState } from "react";
// import { MdMenuOpen } from "react-icons/md";
// import {RiCloseLargeLine } from "react-icons/ri";

// const Navbar = () => {

//     const [isOpen, setIsOpen] = useState(false);

//     return (
//         <div className='w-full h-16 bg-none flex items-center justify-center absolute top-0 left-0 z-50'>
//             <div className="container mx-auto px-4 md:px-0">

//                 {/* desktop navbar  */}
//                 <nav className='w-full flex items-center justify-center gap-10'>

//                     <div className="md:hidden flex items-center justify-center">
//                         <a href="#home" className="font-mono text-x0.5 font-bold text-white">
//             {" "}
//             .geor<span className="text-blue-500">_ge</span>{" "}
//           </a>
//                     </div>

//                     <ul className='hidden md:flex items-center justify-center gap-10'>
//                         <li><a href="#banner" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>home</a></li>
//                         <li><a href="#about" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>about</a></li>
//                         <li><div className='trapezoid'></div></li>
//                         <li><a href="#work" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>projects</a></li>
//                         <li><a href="#contact" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>contact me</a></li>
//                     </ul>
//                     <div className="md:hidden flex items-center justify-center">
//                         <button onClick={() => setIsOpen(!isOpen)} className="text-3xl font-semibold text-white bg-noe cursor-pointer"><MdMenuOpen /></button>
//                     </div>
//                 </nav>


//                 {/* mobile navbar  */}
//                 <nav className={`md:hidden max-w-[350px] h-screen bg-[rgba(#18052d)] backdrop-blur-lg fixed top-0 right-0  w-full flex items-center flex-col justify-center gap-10 ${isOpen ? 'translate-x-0' : 'translate-x-full'}  translate-all duration-300 ease-in-out z-50`}>


//                     <div className="md:hidden flex items-center justify-center">
//                         <button onClick={() => setIsOpen(!isOpen)} className="text-3xl font-semibold text-white bg-noe cursor-pointer"><RiCloseLargeLine /></button>
//                     </div>

//                     <ul className='flex flex-col items-center justify-center gap-10'>
//                         <li><a href="#banner" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>home</a></li>
//                         <li><a href="#about" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>about</a></li>
//                         <li><a href="#work" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>work</a></li>
//                         <li><a href="#contact" className='text-lg text-white font-inter font-medium uppercase cursor-pointer'>contact</a></li>
//                     </ul>

//                 </nav>

//             </div>
//         </div>
//     );
// };

// export default Navbar;



import { useState } from "react";
import { MdMenuOpen } from "react-icons/md";
import {RiCloseLargeLine } from "react-icons/ri";

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    // Function to handle mobile menu link clicks
    const handleMobileMenuClick = () => {
        setIsOpen(false);
    };

    return (
        <div className='w-full h-16 bg-none flex items-center justify-center absolute top-0 left-0 z-50'>
            <div className="container mx-auto px-4 md:px-0">

                {/* desktop navbar  */}
                <nav className='w-full flex items-center justify-center gap-10'>

                    <div className="md:hidden flex items-center justify-center">
                        <a href="#home" className="font-mono text-xl font-bold text-white">
            {" "}
            .geor<span className="text-blue-500">_ge</span>{" "}
          </a>
                    </div>

                    <ul className='hidden md:flex items-center justify-center gap-10'>
                        <li><a href="#home" className='text-lg text-white font-inter font-medium uppercase cursor-pointer hover:text-blue-500 transition-colors'>home</a></li>
                        <li><a href="#about" className='text-lg text-white font-inter font-medium uppercase cursor-pointer hover:text-blue-500 transition-colors'>about</a></li>
                        <li><div className='trapezoid'></div></li>
                        <li><a href="#work" className='text-lg text-white font-inter font-medium uppercase cursor-pointer hover:text-blue-500 transition-colors'>projects</a></li>
                        <li><a href="#contact" className='text-lg text-white font-inter font-medium uppercase cursor-pointer hover:text-blue-500 transition-colors'>contact me</a></li>
                    </ul>
                    <div className="md:hidden flex items-center justify-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-3xl font-semibold text-white bg-none cursor-pointer"><MdMenuOpen /></button>
                    </div>
                </nav>


                {/* mobile navbar  */}
                <nav className={`md:hidden max-w-[350px] h-screen bg-[#18052d]/80 backdrop-blur-lg fixed top-0 right-0 w-full flex items-center flex-col justify-center gap-10 ${isOpen ? 'translate-x-0' : 'translate-x-full'} transition-all duration-300 ease-in-out z-50`}>

                    <div className="absolute top-4 right-4">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-3xl font-semibold text-white bg-none cursor-pointer"><RiCloseLargeLine /></button>
                    </div>

                    <ul className='flex flex-col items-center justify-center gap-10'>
                        <li><a href="#home" onClick={handleMobileMenuClick} className='text-lg text-white font-inter font-medium uppercase cursor-pointer hover:text-blue-500 transition-colors'>home</a></li>
                        <li><a href="#about" onClick={handleMobileMenuClick} className='text-lg text-white font-inter font-medium uppercase cursor-pointer hover:text-blue-500 transition-colors'>about</a></li>
                        <li><a href="#work" onClick={handleMobileMenuClick} className='text-lg text-white font-inter font-medium uppercase cursor-pointer hover:text-blue-500 transition-colors'>work</a></li>
                        <li><a href="#contact" onClick={handleMobileMenuClick} className='text-lg text-white font-inter font-medium uppercase cursor-pointer hover:text-blue-500 transition-colors'>contact</a></li>
                    </ul>

                </nav>

            </div>
        </div>
    );
};

export default Navbar;