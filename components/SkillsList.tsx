import styles from "./SkillsList.module.css"

export default function SkillsList() {
  const skills = ["JavaScript", "React", "Next.js", "TypeScript", "CSS", "Node.js"]

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Skills</h3>
      <ul className={styles.list}>
        {skills.map((skill, index) => (
          <li key={index} className={styles.item}>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}
