import { createContext, useState,useEffect } from "react";
export const LearningContext = createContext(null);
export function LearningProvider({ children }) {
  const [enrolledCourse, setenrolledCourse] = useState(()=>{
    try{
      const saved=localStorage.getItem("skillforge-enrollments");
      const parsed=saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed:[];
    }catch{
      return [];
    }
  })

  useEffect(()=>{
    try{
      localStorage.setItem("skillforge-enrollments", JSON.stringify(enrolledCourse))
    }catch(error){
           console.error("unable to save progress:", error)
    }
  },[enrolledCourse])

  function enrolledcoursesid(courseId) {

    setenrolledCourse((previous) => {
      const alreadyenrolledcourse = previous.some(
        (item) => item.courseId === courseId,
      );
      if (alreadyenrolledcourse) {
        return previous;
      }

      return [...previous, { courseId: courseId, progress: 0 }];
    });
  }

  function updatedcourse(courseID) {
    setenrolledCourse((previous) => {
      return previous.map((item) => {
        if (item.courseId === courseID) {
          return {
            ...item,
            progress: Math.min(100, item.progress + 10),
          };
        }
        return item;
      });
    });
  }

  return (
    <LearningContext.Provider value={{ enrolledCourse,enrolledcoursesid,updatedcourse }}>
      {children}
    </LearningContext.Provider>
  );
}
