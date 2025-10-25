import React, { useState } from "react";
import PageTransition from "../components/PageTransition";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // This is where you would wire up your Express.js backend.
    // For now, we'll just simulate a success message.
    console.log("Form data submitted:", formData);
    setStatus("Your message has been sent successfully! (Simulation)");
    setFormData({ name: "", email: "", message: "" });

    // Clear status after 5 seconds
    setTimeout(() => setStatus(""), 5000);
  };

  return (
    <PageTransition>
      <div className='section-padding container-lg'>
        <div className='text-center max-w-3xl mx-auto'>
          <span className='text-brand-primary font-medium'>GET IN TOUCH</span>
          <h2 className='mt-4'>Contact Me</h2>
          <p className='mt-6 text-lg'>
            Have a project idea, an opportunity, or just want to chat? Feel free
            to reach out.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-3 gap-12 mt-16'>
          {/* Contact Info */}
          <div className='lg:col-span-1 space-y-8 animate-fade-in-up'>
            <ContactInfo
              icon={<Mail size={24} className='text-brand-primary' />}
              title='Email'
              text='princechauhan912586@gmail.com'
              href='mailto:princechauhan912586@gmail.com'
            />
            <ContactInfo
              icon={<Phone size={24} className='text-brand-primary' />}
              title='Phone'
              text='+91 9125868054'
              href='tel:+919125868054'
            />
            <ContactInfo
              icon={<MapPin size={24} className='text-brand-primary' />}
              title='Location'
              text='Greater Noida, India'
            />
          </div>

          {/* Contact Form */}
          <div
            className='lg:col-span-2 bg-brand-card p-8 rounded-xl shadow-lg animate-fade-in-up'
            style={{ animationDelay: "0.2s" }}
          >
            <form onSubmit={handleSubmit} className='space-y-6'>
              <div>
                <label
                  htmlFor='name'
                  className='block text-sm font-medium text-brand-light'
                >
                  Name
                </label>
                <input
                  type='text'
                  name='name'
                  id='name'
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className='mt-1 block w-full px-4 py-3 bg-brand-dark border border-brand-card/50 rounded-lg focus:ring-brand-primary focus:border-brand-primary'
                />
              </div>
              <div>
                <label
                  htmlFor='email'
                  className='block text-sm font-medium text-brand-light'
                >
                  Email
                </label>
                <input
                  type='email'
                  name='email'
                  id='email'
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className='mt-1 block w-full px-4 py-3 bg-brand-dark border border-brand-card/50 rounded-lg focus:ring-brand-primary focus:border-brand-primary'
                />
              </div>
              <div>
                <label
                  htmlFor='message'
                  className='block text-sm font-medium text-brand-light'
                >
                  Message
                </label>
                <textarea
                  name='message'
                  id='message'
                  rows='6'
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className='mt-1 block w-full px-4 py-3 bg-brand-dark border border-brand-card/50 rounded-lg focus:ring-brand-primary focus:border-brand-primary'
                ></textarea>
              </div>
              <div className='flex flex-col sm:flex-row justify-between items-center gap-4'>
                <button
                  type='submit'
                  className='w-full sm:w-auto px-10 py-3 font-medium text-brand-dark bg-brand-primary rounded-lg shadow-lg hover:bg-opacity-90 transition-all'
                >
                  Send Message
                </button>
                {status && (
                  <p className='text-sm text-brand-primary'>{status}</p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

const ContactInfo = ({ icon, title, text, href }) => (
  <div className='flex gap-4'>
    <div className='flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-brand-card'>
      {icon}
    </div>
    <div>
      <h4 className='text-brand-light font-semibold'>{title}</h4>
      {href ? (
        <a
          href={href}
          className='text-brand-secondary hover:text-brand-primary break-all transition-colors'
        >
          {text}
        </a>
      ) : (
        <p className='text-brand-secondary break-all'>{text}</p>
      )}
    </div>
  </div>
);

export default Contact;
