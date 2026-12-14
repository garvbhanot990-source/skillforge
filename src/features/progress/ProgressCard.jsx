import Button from "../../components/ui/Button";
function ProgressCard({
    course,
    progress,
    onContinue
}){
    return(
        <article>
            <h2>{course.title}</h2>
            <p>{course.progress}</p>
            <p>Progress: {progress}</p>

            <progress value={progress} max={100} aria-label={`${course.title} progress`} />
            <Button onClick={onContinue} disabled={progress===100}>
                {progress===100 ? "Completed" : "Continue Learning"}
            </Button>
        </article>
    )
}

export default ProgressCard;