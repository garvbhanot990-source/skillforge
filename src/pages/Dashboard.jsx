import { useUser } from "../hooks/useUser";
import { useLearning } from "../hooks/useLearning";
import { courses } from "../data/courses";
import { calculate } from "../features/progress/calculateProgress";
import ProgressCard from "../features/progress/ProgressCard";

function Dashboard(){
    const {user}=useUser();
    const {enrolledCourse,updatedcourse}=useLearning();
    const {totalcourses,completedcourses,averageProgress}=calculate(enrolledCourse);
    return(
        <main className="dashboard-page">
            <section className="dashboard-header">
                <h1 className="context-data">Welcome,{user ? user.name: "Guest"}</h1>
                <p className="dashboard-subtitle">Here's an overview of your learning journey</p>
            </section>

            <section className="dashboard-stats">
                <div className="stat-card">
                    <p className="stat-number">{totalcourses}</p>
                    <p className="stat-label">Enrolled Courses</p>
                </div>
                <div className="stat-card">
                    <p className="stat-number">{completedcourses}</p>
                    <p className="stat-label">Completed</p>
                </div>
                <div className="stat-card">
                    <p className="stat-number">{averageProgress}%</p>
                    <p className="stat-label">Average Progress</p>
                </div>
                <div className="stat-card">
                    <p className="stat-number">5</p>
                    <p className="stat-label">Day Streak</p>
                </div>
            </section>

            <section className="dashboard-section">
                <h2 className="dashboard-section-title">Continue Learning</h2>
                <div className="dashboard-course-list">
                    {enrolledCourse.length===0 && (
                        <p className="dashboard-empty">You haven't enrolled in any course yet.</p>
                    )}
                    {enrolledCourse.map((item)=>{
                        const course=courses.find((c)=> c.id===item.courseId);
                        if(!course) return null;
                        return (
                            <ProgressCard
                                key={item.courseId}
                                course={course}
                                progress={item.progress}
                                onContinue={()=> updatedcourse(item.courseId)}
                            />
                        );
                    })}
                </div>
            </section>

            <section className="dashboard-section">
                <h2 className="dashboard-section-title">Recent Activity</h2>
                <ul className="activity-list">
                    <li className="activity-item">Completed lesson "Arrays & Loops" in JavaScript Masterclass</li>
                    <li className="activity-item">Enrolled in React From Zero to Hero</li>
                    <li className="activity-item">Finished Python for Beginners 🎉</li>
                </ul>
            </section>
        </main>
    )
}

export default Dashboard;