import CourseCard from "../features/courses/components/CourseCard";
import { courses } from "../data/courses";
import { useState } from "react";

function Courses() {
  const [search,setsearch]=useState("");
  const [level,setlevel]=useState("All");
  const [sortBy,setSortBy]=useState("default");
  const filteredcourses=courses.filter((course)=>{
    const matchsearch=course.title.toLowerCase().includes(search.toLowerCase());
    if(level==="All") return matchsearch;
    return matchsearch && course.level===level;
  });

  const sortedcourse=[...filteredcourses];
  if(sortBy==="shortest"){
    sortedcourse.sort((a,b)=> parseInt(a.duration)-parseInt(b.duration));
  }else if(sortBy==="longest"){
    sortedcourse.sort((a,b)=> parseInt(b.duration)-parseInt(a.duration))
  }
  return (
    <>
    <div className="search-bar">
      <input type="text" placeholder="Search Courses..." value={search} onChange={(event)=> setsearch(event.target.value)} />
      <select className="level-select" value={level} onChange={(event)=> setlevel(event.target.value)}>
        <option className="level-option" value="All">All level</option>
        <option className="level-option" value="Beginner">Begineer</option>
        <option className="level-option" value="Intermediate">Intermediate</option>
        <option className="level-option" value="Advanced">Advanced</option>
      </select>

      <select value={sortBy} onChange={(sort)=> setSortBy(sort.target.value)} className="sort-by">
        <option value="default" className="sort-option">Default</option>
        <option value="shortest" className="sort-option">Shortest</option>
        <option value="longest" className="sort-option">Longest</option>
      </select>
      
    </div>
      <div className="courses-card">
        <main>
          <h1 className="heading-cours-1">Explore Courses</h1>
          <p className="discover-courses">
            Discover your next learning opportunity
          </p>
          <div className="division-3">
            {sortedcourse.map((item) => (
           <CourseCard key={item.id} course={item} />
            ))}
          </div>
        </main>
      </div>
    </>
  );
}

export default Courses;
