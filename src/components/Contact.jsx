import { FaEnvelope, FaMapMarked, FaMapMarkedAlt, FaPhone } from "react-icons/fa";

const Contact = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-12 bg-cover bg-center"
        style={{backgroundImage:"url('https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg')"}}>
             <div
                className="
                    bg-white/[0.08]
                    backdrop-blur-2xl
                    border
                    border-white/20
                    shadow-[0_8px_32px_rgba(0,0,0,0.45)]
                    rounded-3xl
                    p-8
                    w-full
                    max-w-2xl
                "
                >
                 <h1
                    className="
                        text-5xl
                        font-black
                        text-center
                        tracking-[0.15em]
                        bg-gradient-to-r
                        from-yellow-300
                        via-white
                        to-yellow-300
                        bg-clip-text
                        text-transparent
                        mb-6
                    "
                    >
                    CONTACT US
                    </h1>

                  <p className="text-white/80 text-center mb-8 text-lg">
  We'd love to hear from you. Send us a message anytime.
                                                            </p>
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-white">
                            Name
                        </label>
                       <input
                          type="text"
                          className="
                                        w-full
                                        bg-white/[0.08]
                                        border
                                        border-white/20
                                        text-white
                                        placeholder-white/50
                                        rounded-2xl
                                        p-3
                                        backdrop-blur-xl
                                        focus:outline-none
                                        focus:border-yellow-300
                                        transition-all
                                        "
                                placeholder="Enter your name"
                                />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-white">
                            Email
                        </label>
                       <input
                                type="text"
                                className="
                                 w-full
                                                    bg-white/[0.08]
                                                    border
                                                    border-white/20
                                                    text-white
                                                    placeholder-white/50
                                                    rounded-2xl
                                                    p-3
                                                    backdrop-blur-xl
                                                    focus:outline-none
                                                    focus:border-yellow-300
                                                    transition-all
                                                    "
                                                   
                                   placeholder="Enter your Email"                                                 
                                />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-white">
                            Message
                        </label>
                        <textarea
                        rows="4"
                        className="
                                    w-full
                                    bg-white/[0.08]
                                    border
                                    border-white/20
                                    text-white
                                    placeholder-white/50
                                    rounded-2xl
                                    p-3
                                    backdrop-blur-xl
                                    focus:outline-none
                                    focus:border-yellow-300
                                    transition-all
                                    "
                        placeholder="Enter your message"/>
                    </div>
                    <button
                        className="
                            w-full
                            py-3
                            rounded-2xl
                            font-semibold
                            bg-gradient-to-r
                            from-yellow-400
                            to-yellow-600
                            text-black
                            hover:scale-[1.02]
                            transition-all
                            duration-300
                        "
                        >
                        Send Message
                        </button>
                </form>
                <div className="mt-8 text-center">
                    <h2
                        className="
                            text-2xl
                            font-bold
                            text-white
                            mb-6
                        "
                        >
                        Contact Information
                        </h2>

                    <div className="flex flex-col items-center space-y-4">
                        <div className="flex items-center text-gray-200">
                        <FaPhone className="text-yellow-300 mr-3" />
                        <span>+91 89779 XXXXX</span>
                        </div>

                        <div className="flex items-center text-gray-200">
                        <FaEnvelope className="text-yellow-300 mr-3" />
                        <span>dhanush443@gmail.com</span>
                        </div>

                        <div className="flex items-center text-gray-200 max-w-sm">
                        <FaMapMarkedAlt className="text-yellow-300 mr-3 flex-shrink-0" />
                        <span>
                            1-166A New Kota Street, Narayanavanam,
                            Tirupati District, Andhra Pradesh,
                            India - 517581
                        </span>
                        </div>
                    </div>
                    </div>
             </div>
        </div>
    );
}
export default Contact;