"use client";

import { useState } from "react";
import { FiMail, FiGithub, FiLinkedin, FiTwitter, FiSend } from "react-icons/fi";
import { useTheme } from "@/components/Shell";

const EMAIL = "sairajtripathy4@gmail.com";

const Contact = () => {
  const isDark = useTheme() === "dark";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // shortcut: hands off to the visitor's mail app, no backend; swap for an API route/EmailJS if you want in-page delivery.
    const subject = encodeURIComponent(`Portfolio message from ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\n— ${formData.name} (${formData.email})`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    // Keep the text: if no mail app is set up, the visitor must not lose their message.
    setTimeout(() => setSubmitted(false), 4000);
  };

  const socials = [
    {
      icon: <FiMail size={20} />,
      label: "Email",
      href: `mailto:${EMAIL}`,
    },
    {
      icon: <FiGithub size={20} />,
      label: "GitHub",
      href: "https://github.com/SairajTripathy-0077",
    },
    {
      icon: <FiLinkedin size={20} />,
      label: "LinkedIn",
      href: "https://linkedin.com/in/sairaj-tripathy",
    },
    {
      icon: <FiTwitter size={20} />,
      label: "Twitter",
      href: "https://twitter.com/SairajTripwajm",
    },
  ];

  return (
    <div
      className="mt-4 mx-5 min-h-screen pb-20"
    >
      <h1 className="text-4xl md:text-9xl font-bebas">Contact</h1>

      <h2 className="text-lg md:text-2xl mt-6">
        Have a project in mind or just want to say hello? I&apos;d love to hear
        from you.
      </h2>

      <h3 className="text-2xl text-gray-400 mt-8 font-bebas">Get in Touch</h3>
      <hr className="w-full mt-1 mb-6" />

      <div className="flex flex-col lg:flex-row gap-12 mt-4">
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="contact-name" className="text-sm font-bebas tracking-wider text-gray-400">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your name"
              className={`w-full px-4 py-3 rounded-lg border outline-none transition-all duration-300 font-betania text-lg ${
                isDark
                  ? "bg-zinc-900 border-zinc-700 text-white placeholder-zinc-500 focus:border-white"
                  : "bg-gray-50 border-gray-300 text-black placeholder-gray-400 focus:border-black"
              }`}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-email" className="text-sm font-bebas tracking-wider text-gray-400">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="you@example.com"
              className={`w-full px-4 py-3 rounded-lg border outline-none transition-all duration-300 font-betania text-lg ${
                isDark
                  ? "bg-zinc-900 border-zinc-700 text-white placeholder-zinc-500 focus:border-white"
                  : "bg-gray-50 border-gray-300 text-black placeholder-gray-400 focus:border-black"
              }`}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="contact-message" className="text-sm font-bebas tracking-wider text-gray-400">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              placeholder="Tell me about your project..."
              className={`w-full px-4 py-3 rounded-lg border outline-none transition-all duration-300 resize-none font-betania text-lg ${
                isDark
                  ? "bg-zinc-900 border-zinc-700 text-white placeholder-zinc-500 focus:border-white"
                  : "bg-gray-50 border-gray-300 text-black placeholder-gray-400 focus:border-black"
              }`}
            />
          </div>

          <button
            type="submit"
            className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bebas text-xl tracking-wider transition-all duration-300 cursor-pointer ${
              isDark
                ? "bg-white text-black hover:bg-gray-200"
                : "bg-black text-white hover:bg-gray-800"
            }`}
          >
            <FiSend size={18} />
            {submitted ? "Opening your mail app…" : "Send Message"}
          </button>
        </form>

        {/* Social Links */}
        <div className="flex flex-col gap-6 lg:w-80">
          <h3 className="text-2xl text-gray-400 font-bebas">Elsewhere</h3>
          <hr className="w-full mt-[-8px]" />

          <div className="flex flex-col gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-4 px-4 py-3 rounded-lg border transition-all duration-300 group ${
                  isDark
                    ? "border-zinc-800 hover:border-white hover:bg-zinc-900"
                    : "border-gray-200 hover:border-black hover:bg-gray-50"
                }`}
              >
                <span className="transition-transform duration-300 group-hover:scale-110">
                  {social.icon}
                </span>
                <span className="font-bebas text-lg tracking-wider">
                  {social.label}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
