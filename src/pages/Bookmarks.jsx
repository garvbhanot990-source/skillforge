import { Link } from "@tanstack/react-router";
import  useBookmarkStore  from "../store/useBookmarkStore.js";
import  {courses}  from "../data/courses.js";
import CourseCard from "../features/courses/components/CourseCard.jsx";

function Bookmarks() {

    const bookmarks = useBookmarkStore(
        state => state.bookmarks
    );

    const savedCourses = courses.filter(
        course => bookmarks.includes(course.id)
    );

    return (
        <main className="bookmarks-page">

            <h1 className="bookmarks-heading">My Bookmarks</h1>

            <p className="bookmarks-count">{savedCourses.length} saved courses</p>

            {savedCourses.length === 0 ? (

                <section className="bookmarks-empty">
                    <h2 className="bookmarks-empty-heading">No saved courses yet</h2>

                    <Link to="/courses" className="bookmarks-link">
                        Explore Courses
                    </Link>
                </section>

            ) : (

                <div className="bookmarks-grid">

                    {savedCourses.map(course => (
                        <CourseCard
                            key={course.id}
                            course={course}
                        />
                    ))}

                </div>

            )}

        </main>
    );
}

export default Bookmarks;