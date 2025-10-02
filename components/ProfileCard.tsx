import Image from "next/image"
import styles from "./ProfileCard.module.css"

export default function ProfileCard() {
  return (
    <div className={styles.card}>
      <div className={styles.imageContainer}>
        <Image
          src="https://picsum.photos/200/200"
          alt="Profile picture"
          width={200}
          height={200}
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <h2 className={styles.name}>Christian G. Bacong</h2>
        <p className={styles.age}>Age: 21</p>
        <p className={styles.description}>
          A Passionate gamer and student willing to learn anything to succeed in life.
        </p>
      </div>
    </div>
  )
}
