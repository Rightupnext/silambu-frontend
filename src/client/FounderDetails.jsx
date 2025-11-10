import React from "react";
import { LinkedinOutlined, MailOutlined, PhoneOutlined } from "@ant-design/icons";

const FounderDetails = ({ name, role, bio, image, linkedin, email, phone }) => {
    return (
        <div className="flex flex-col md:flex-row items-center gap-8 p-6 md:p-12  bg-gradient-to-br from-rose-50 via-purple-50 to-amber-50 shadow-lg rounded-2xl  mx-auto">
            {/* Image Section */}
            {/* <div className="w-full md:w-1/3 flex justify-center">
                <img
                    src={image}
                    alt={name}
                    className="w-56 h-56 md:w-72 md:h-72 object-cover rounded-xl shadow-md hover:scale-105 transition-transform duration-300"
                />
            </div> */}

            {/* Details Section */}
            <div className="w-full md:w-2/3 text-center md:text-center mx-auto">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-900">{name}</h2>
                <p className="text-lg text-[#d6b7a8] font-medium mt-1">{role}</p>
                <p className="text-gray-600 mt-4 leading-relaxed text-sm md:text-base">{bio}</p>

                {/* Social Icons */}
                {/* <div className="mt-5 flex justify-center md:justify-start gap-4">
                    {linkedin && (
                        <a href={linkedin} target="_blank" rel="noopener noreferrer" className="text-xl hover:scale-110 transition">
                            <LinkedinOutlined />
                        </a>
                    )}
                    {email && (
                        <a href={`mailto:${email}`} className="text-xl hover:scale-110 transition">
                            <MailOutlined />
                        </a>
                    )}
                    {phone && (
                        <a href={`tel:${phone}`} className="text-xl hover:scale-110 transition">
                            <PhoneOutlined />
                        </a>
                    )}
                </div> */}
            </div>
        </div>
    );
};

export default FounderDetails;
