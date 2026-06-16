const ServicesPage = () => {
  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <h1 className="text-3xl font-bold mb-4">Our Services</h1>

      <p className="text-gray-700 mb-6">
        Our AI Mock Interview platform provides intelligent tools to help you
        prepare effectively for technical and behavioral interviews.
      </p>

      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold mb-1">
            AI-Powered Mock Interviews
          </h2>
          <p className="text-gray-700">
            Practice real interview scenarios generated using artificial
            intelligence, tailored to specific roles and skills.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-1">
            Personalized Feedback
          </h2>
          <p className="text-gray-700">
            Receive structured feedback on your answers, communication clarity,
            confidence, and technical depth to improve continuously.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-1">
            Technical & Behavioral Rounds
          </h2>
          <p className="text-gray-700">
            Prepare for both technical interviews and HR/behavioral rounds with
            role-specific and difficulty-adjusted questions.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-1">
            Interview Performance Insights
          </h2>
          <p className="text-gray-700">
            Track your progress across multiple mock interviews and identify
            areas of improvement using AI-driven insights.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
