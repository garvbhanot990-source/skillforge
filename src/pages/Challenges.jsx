const challenges = [
  {
    id: 1,
    title: "Reverse a String",
    description: "Write a function that takes a string and returns it reversed.",
    category: "Strings",
    level: "Beginner",
    points: 10,
    example: 'reverse("hello") → "olleh"',
  },
  {
    id: 2,
    title: "Even or Odd",
    description: 'Write a function that returns "Even" or "Odd" for a given number.',
    category: "Numbers",
    level: "Beginner",
    points: 10,
    example: 'check(7) → "Odd"',
  },
  {
    id: 3,
    title: "Find the Largest Number",
    description: "Return the largest number in an array without using Math.max.",
    category: "Arrays",
    level: "Beginner",
    points: 15,
    example: "largest([3, 9, 4]) → 9",
  },
  {
    id: 4,
    title: "Palindrome Checker",
    description: "Check if a word reads the same forwards and backwards.",
    category: "Strings",
    level: "Intermediate",
    points: 20,
    example: 'isPalindrome("level") → true',
  },
  {
    id: 5,
    title: "Remove Duplicates",
    description: "Return a new array that keeps only one copy of each value.",
    category: "Arrays",
    level: "Intermediate",
    points: 25,
    example: "unique([1, 2, 2, 3]) → [1, 2, 3]",
  },
  {
    id: 6,
    title: "Count the Letters",
    description: "Return an object with how many times each letter appears in a word.",
    category: "Objects",
    level: "Intermediate",
    points: 30,
    example: 'count("noon") → { n: 2, o: 2 }',
  },
  {
    id: 7,
    title: "Flatten a Nested Array",
    description: "Flatten an array of any depth without using the flat() method.",
    category: "Recursion",
    level: "Advanced",
    points: 40,
    example: "flatten([1, [2, [3]]]) → [1, 2, 3]",
  },
  {
    id: 8,
    title: "Build a Debounce Function",
    description: "Make a function that runs only after the user stops calling it for a set time.",
    category: "Functions",
    level: "Advanced",
    points: 50,
    example: "debounce(search, 300) → runs once, 300ms after the last call",
  },
];

function Challenges() {
  return (
    <main className="challenges-page">
      <h1 className="challenges-heading">Coding Challenges</h1>
      <p className="challenges-text">Practice your skills and earn points</p>

      <div className="challenges-grid">
        {challenges.map((challenge) => (
          <article key={challenge.id} className="challenge-card">
            <div className="challenge-top">
              <span className={`challenge-level ${challenge.level.toLowerCase()}`}>
                {challenge.level}
              </span>
              <span className="challenge-points">{challenge.points} points</span>
            </div>

            <h2 className="challenge-title">{challenge.title}</h2>
            <p className="challenge-category">{challenge.category}</p>
            <p className="challenge-description">{challenge.description}</p>
            <code className="challenge-example">{challenge.example}</code>
          </article>
        ))}
      </div>
    </main>
  );
}

export default Challenges;
