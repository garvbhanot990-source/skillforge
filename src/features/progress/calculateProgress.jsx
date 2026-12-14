export function calculate(enrollments) {
  const totalcourses = enrollments.length;
  const completedcourses = enrollments.filter(
    (item) => item.progress === 100,
  ).length;
  const totalprogress = enrollments.reduce(
    (total, item) => total + item.progress,
    0,
  );
  const averageProgress =
    totalprogress === 0 ? 0 : Math.round(totalprogress / totalcourses);
  return { totalcourses, completedcourses, averageProgress };
}
