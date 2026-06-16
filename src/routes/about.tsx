import { motion } from "framer-motion";

const members = [
  {
    name: "Swaraj Tale",
    roll: "Roll No: A-68",
    email: "officialswaraj123@gmail.com",
  },
  {
    name: "Prajwal Chavhan",
    roll: "Roll No: A-47",
    email: "prajwalchavhan089@gmail.com",
  },
  {
    name: "Gauri Gadhvale",
    roll: "Roll No: A-20",
    email: "gaurigadhawale@gmail.com",
  },
  {
    name: "Sakshi Somkuwar",
    roll: "Roll No: A-53",
    email: "sakshisomkuwar21@gmail.com",
  },
];

const AboutPage = () => {
  return (
    <div className="container mx-auto p-6 max-w-5xl">
      {/* About Section */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-bold mb-4"
      >
        About Us
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-gray-700 mb-4"
      >
        Our AI Interview System is designed to help students and professionals
        prepare effectively for real-world interviews using intelligent,
        AI-driven mock interview experiences.
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-gray-700 mb-6"
      >
        The platform simulates realistic interview scenarios and provides
        structured feedback based on communication skills, confidence, and
        performance.
      </motion.p>

      {/* Mission */}
      <h2 className="text-2xl font-semibold mb-3">Our Mission</h2>
      <p className="text-gray-700 mb-10">
        To make interview preparation accessible, effective, and stress-free
        using artificial intelligence and data-driven feedback.
      </p>

      {/* Group Members Section */}
      <h2 className="text-2xl font-semibold mb-6 text-center">
        Project Group Members
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {members.map((member, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className="bg-black rounded-xl shadow-md p-5 text-center hover:shadow-xl transition"
          >
            {/* Avatar */}
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xl font-bold">
              {member.name.charAt(0)}
            </div>

            <h3 className="font-semibold text-lg text-white">{member.name}</h3>
            <p className="text-sm text-gray-500">{member.roll}</p>
            <p className="text-sm text-gray-600 mt-1">{member.email}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AboutPage;
