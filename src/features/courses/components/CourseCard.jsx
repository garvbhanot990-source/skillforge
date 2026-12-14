import Button from "../../../components/ui/Button";
import { Clock, BookOpen, StarCheck, ThumbsUpIcon,Bookmark,BookmarkCheck } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import usebookmarkstore from "../../../store/useBookmarkStore";

function CourseCard({ course }) {
  const navigate = useNavigate();
  const isBookmarked=usebookmarkstore(state=> state.bookmarks.includes(course.id));
  const toogleBookmark=usebookmarkstore(state => state.tooglebookmark)

  function handleviewcourse() {
    navigate({
      to: "/courses/$courseID",
      params: {
        courseID: String(course.id),
      },
    });
  }
  return (
    <article className="course-card">
      <BookOpen size={35} />
      <h2 className="heading-of-courses">{course.title}</h2>
      <p className="description-of-courses">{course.descriptions}</p>
      <p className="category-of-courses">{course.category}</p>
      <p className="courses-level">{course.level}</p>
      <p className="Instructor">{course.instructor}</p>
      <StarCheck size={30} />
      <p className="rating">{course.rating}</p>
      <p className="price">{course.price}</p>
      <p className="tags">{course.tags}</p>
      <ThumbsUpIcon size={32} />
      <p className="students">{course.student}</p>
      <div className="division-of-clock">
        <Clock size={18} />
        <span className="span-course">{course.duration}</span>
      </div>

      <Button onClick={handleviewcourse}>View Course</Button>
      <Button onClick={()=> toogleBookmark(course.id)}>{isBookmarked ? (
        <BookmarkCheck size={20} />
        ):(
          <Bookmark size={20} />
        )} {isBookmarked ? "saved" : "Saved Courses"} </Button>
    </article>
  );
}

export default CourseCard;
