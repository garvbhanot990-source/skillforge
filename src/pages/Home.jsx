import Button from "../components/ui/Button";

import {
  ArrowRight,
  BookOpen,
  Bot,
  Brain,
  CodeXml,
  Sparkle,
  ThumbsUp,
} from "lucide-react";
import { categories } from "../constants/categories";
import { useNavigate } from "@tanstack/react-router";

const featuresicons = [
  {
    title1: "Javascript-Masterclass",
    Description: "Starting from the Begineer-Level",
    logos: CodeXml,
  },

  {
    title1: "React-Development",
    Description: "Next-gen Frontend Technology",
    logos: Bot,
  },

  {
    title1: "Python",
    Description: "Learn How to code for Begineer",
    logos: Sparkle,
  },

  {
    title1: "AI",
    Description: "Learn Machine Learning AI tools and How to code with AI",
    logos: Brain,
  },
];

function Home() {
  const navigate = useNavigate();

  function handleGetStarted() {
    navigate({ to: "/login" });
  }

  function handleExportCourses() {
    navigate({ to: "/courses" });
  }

  function navigatetab() {
    navigate({ to: "/login" });
  }

  return (
    <>
      <main>
        <section className="main-section">
          <h1 className="main-container-heading">
            Build skills for your future
          </h1>
          <p className="constructor-para">
            Master Programming through courses, challenges and learning roadmaps
          </p>

          <Button
            className="child-buttons"
            onClick={handleGetStarted}
            backgroundColor="#4f46e5"
          >
            Get Started
            <ArrowRight size={18} />
          </Button>

          <Button
            className="child-button-2"
            onClick={handleExportCourses}
            backgroundColor="#16a34a"
          >
            <BookOpen size={18} />
            Explore Courses
          </Button>
        </section>

        <section className="null-container">
          <h2 className="explore-learning-categories">
            Explore Learning Categories
          </h2>
          <ul className="unorderedlist">
            <li className="cat-list">
              {categories.map((item) => {
                const Icon = item.icon;
                return (
                  <div>
                    <Icon size={40} color={item.color} />
                    <p className="container-sub-para" key={item.id}>
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </li>
          </ul>
        </section>

        <section className="featured-courses">
          <ul className="feautres-list">
            <li className="features-list3">
              {featuresicons.map((items) => {
                const NewIcons = items.logos;
                return (
                  <div className="division-features-logos">
                    <NewIcons size={35} />
                    <h2 className="entery-level-programs">{items.title1}</h2>
                    <p className="para-Descriptions">{items.Description}</p>
                  </div>
                );
              })}
            </li>
          </ul>
        </section>

        <section className="Section-3">
          <h3 className="heading-why">Why SkillForge?</h3>
          <li className="containerwhy">Practical Learning</li>
          <li className="containerwhy">Structured Roadmaps</li>
          <li className="containerwhy">Track Progress</li>

          <div className="Final-sections">
            <p className="Starting-point">Ready to Start your Journey</p>
            <Button onClick={navigatetab} className="child-button-5">
              {" "}
              <ThumbsUp size={20} />
              Start Learning
            </Button>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;
