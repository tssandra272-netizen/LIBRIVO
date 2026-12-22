export default function Contact() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-20">

      <h1 className="font-display text-5xl mb-5">
        Contact Us
      </h1>

      <p className="text-muted mb-10">
        Have questions? Send us a message.
      </p>

      <form className="bg-white border border-line p-8 rounded-xl space-y-5">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full border border-line p-4 rounded-lg"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full border border-line p-4 rounded-lg"
        />

        <input
          type="text"
          placeholder="Subject"
          className="w-full border border-line p-4 rounded-lg"
        />

        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full border border-line p-4 rounded-lg"
        />

        <button className="bg-oxblood text-white px-8 py-3 rounded-full">
          Send Message
        </button>

      </form>

    </section>
  );
}