import { profile } from "../data/profile";
import ContactForm from "../features/contact/ContactForm";

const ContactPage = () => {
  return (
    <section className="min-h-screen py-20 px-6 md:px-32 text-white">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">¿Hablamos? 📬</h1>
        <p className="text-gray-300">
          Si tienes un proyecto, idea o simplemente deseas saludar, no dudes en enviarme un mensaje.
        </p>
      </div>

      <ContactForm variant="page" idPrefix="contact" />

      <div className="mt-12 text-center text-gray-400">
        <p>O también puedes escribirme directamente a:</p>
        <a href={`mailto:${profile.email}`} className="text-blue-400 hover:underline">
          {profile.email}
        </a>
      </div>
    </section>
  );
};

export default ContactPage;
