// src/routes/contact.tsx
const ContactPage = () => {
  return (
    <div className="container mx-auto p-6 max-w-3xl">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>

      <p className="text-gray-600 mb-6">
        Have questions or feedback? We’d love to hear from you.
      </p>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border rounded px-4 py-2"
        />

         <input
          type="email"
          placeholder="Your Email"
          className="w-full border rounded px-4 py-2"
        />

        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full border rounded px-4 py-2"
        />

        <button
          type="submit"
          className="bg-black text-white px-6 py-2 rounded hover:opacity-90"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default ContactPage;
