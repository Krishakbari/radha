import React from "react";
import { Briefcase, Heart, Users, BookOpen, Star } from "lucide-react";
import { FaInstagram, FaFacebookF, FaWhatsapp, FaLinkedinIn } from "react-icons/fa";
import logo from "../assets/rl.png";

const Home = () => {
    const services = [
        {
            icon: <Briefcase className="w-6 h-6" />,
            title: "Corporate Events",
            description: "Catering for meetings, conferences, and professional gatherings.",
        },
        {
            icon: <Heart className="w-6 h-6" />,
            title: "Weddings & Celebrations",
            description: "Memorable menus for weddings, anniversaries, and special occasions.",
        },
        {
            icon: <Users className="w-6 h-6" />,
            title: "Social Events",
            description: "Perfect catering for parties, festivals, and community events.",
        },
        {
            icon: <BookOpen className="w-6 h-6" />,
            title: "Custom Menus",
            description: "Tailored menu planning to match your taste and requirements.",
        },
    ];

    return (
        <div className="min-h-screen w-full flex flex-col text-gray-800 bg-gradient-to-b from-white via-blue-200 to-white relative overflow-hidden">
            {/* Decorative soft glows */}
            <div className="absolute top-32 left-20 w-64 h-64 bg-blue-200/40 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-72 h-72 bg-cyan-200/30 rounded-full blur-3xl"></div>

            {/* Logo */}
            <header className="flex justify-center items-center py-4 sm:py-6 relative z-10">
                <img src={logo} alt="Radhe Caterers Logo" className="h-20  object-contain" />
            </header>

            {/* Tagline */}
            <section className="text-center mt-1 sm:mt-3 px-3 sm:px-4 relative z-10">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wide text-gray-900">
                    Fresh Ideas, Fresh Ingredients, Unforgettable Events.
                </h2>
                <p className="mt-4 text-base sm:text-lg md:text-xl text-blue-700 font-medium">
                    Taste the Difference. Celebrate the Moment.
                </p>
                <p className="mt-6 sm:mt-4 text-gray-600 max-w-xl sm:max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
                    From intimate gatherings to grand celebrations, we deliver catering services that blend
                    flavor, creativity, and unforgettable presentation.
                </p>
            </section>

            {/* Reviews Button */}
            <section className="text-center mt-2 sm:mt-5 px-3 sm:px-4 relative z-10">
                <a
                    href="https://www.google.com/search?sca_esv=adfd38bc1a36b954&sxsrf=AE3TifMAzPhCw_CI7X3UYK-vFTBL82ygew:1756721474965&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-E2jcIffpgkaVFtHktShFzU4k34sABc2QrYzcozLhtQu-ksOR1b5u5TMLknnrCnM_EXR1NoFMrFH0NeZZllO4DXsTu1FK&q=Radha+Caterers+Reviews&sa=X&ved=2ahUKEwjg9u-7qbePAxX9RmwGHaLcBuEQ0bkNegQIJhAE&biw=1536&bih=776&dpr=1.25"
                    className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 
           bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600
           text-white font-semibold text-sm sm:text-base rounded-full 
           shadow-lg hover:shadow-xl transform hover:scale-105 
           transition-all duration-300 ease-in-out
           border border-blue-400/30"
                >
                    <Star className="w-5 h-5" />
                    Our Reviews
                    <Star className="w-5 h-5" />
                </a>

            </section>

            {/* Services */}
            <main className="flex-1 flex items-center justify-center px-3 sm:px-4 md:px-6 mt-2 sm:mt-10 relative z-10">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full max-w-6xl">
                    {services.map((s, i) => (
                        <div
                            key={i}
                            className="flex flex-col items-center text-center bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-md border hover:shadow-2xl hover:scale-105 transition"
                        >
                            <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 text-white shadow-md mb-3 sm:mb-4">
                                {s.icon}
                            </div>
                            <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900">{s.title}</h3>
                            <p className="mt-1 sm:mt-2 text-xs sm:text-sm text-gray-600 leading-snug">{s.description}</p>
                        </div>
                    ))}
                </div>
            </main>

            {/* Social links */}
            <footer className="py-6 sm:py-10 relative z-10 text-center">
                <div className="flex justify-center gap-5 sm:gap-8 mb-6">
                    {[
                        { icon: <FaInstagram />, link: "https://www.instagram.com/radhacaterers" },
                        { icon: <FaFacebookF />, link: "https://www.facebook.com/RadhaCaterers2016" },
                        { icon: <FaWhatsapp />, link: "https://api.whatsapp.com/send/?phone=%2B918000396216&text=Hello+Radha+Caterers" },
                        { icon: <FaLinkedinIn />, link: "https://www.linkedin.com/in/shailesh-godhani-85ba671b6" },
                    ].map((s, i) => (
                        <a
                            key={i}
                            href={s.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-full 
                   bg-gradient-to-tr from-blue-500 to-cyan-400 text-white text-xl sm:text-2xl 
                   shadow-lg hover:scale-125 hover:rotate-6 hover:shadow-2xl 
                   transition-transform duration-300"
                        >
                            {s.icon}
                        </a>
                    ))}
                </div>

                {/* Closing note */}
                <p className="text-blue-700 text-sm sm:text-base font-medium ">
                    Please visit us – we'll be very happy to serve you!✨
                </p>
            </footer>

        </div>
    );
};

export default Home;