import { useParams,Link } from "@tanstack/react-router";
import { courses } from "../data/courses";
import Button from "../components/ui/Button";
import { Clock,BookOpen } from "lucide-react";
import { useLearning } from "../hooks/useLearning";
import { useUser } from "../hooks/useUser";
import { useNavigate } from "@tanstack/react-router";

function CourseDetails(){
    const {courseID}=useParams({
        from:"/courses/$courseID"
    })

    const {user}=useUser();
    const {enrolledCourse,enrolledcoursesid}=useLearning();
    const navigate=useNavigate()

    const course=courses.find(
        (item)=> item.id===Number(courseID)
    );
    if(!course){
        return(
            <main>
                <h1 className="headin-details">Course Not found</h1>
                <Link to="/courses">Back to Courses</Link>
            </main>
        );
    }

    const isEnrolled=enrolledCourse.some(item=>item.courseId===course.id)

    function handleEnroll(){
        if(!user){
            navigate({
                to:"/login"
            })
            return
        }
        enrolledcoursesid(course.id)
    }

    return(
        <main className="courses-detail">
            <Link to="/courses">Back to Courses</Link>
            <BookOpen size={50} />
            <h1 className="courses-detail-heading">{course.title}</h1>
            <p className="para-detail-courses">{course.description}</p>
            <p className="course-detail-category">{course.category}</p>
            <p className="course-detail-level">{course.level}</p>
            <p className="course-detail-students">{course.students}</p>
            <p className="course-detail-price">{course.price}</p>

        <div className="null-details-courses">
            <Clock size={20} />
            <span className="span-container">{course.duration}</span>
        </div>

        <Button onClick={handleEnroll} disabled={Boolean(user) && isEnrolled}>{user && isEnrolled ? "Already Enrolled" : "Enroll Now"}</Button>

        </main>
    )
}

export default CourseDetails;
