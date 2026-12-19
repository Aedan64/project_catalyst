import CampaignLink from "../components/CampaignLink";
import styles from "../components/Splash.module.css";

export default function Campaign() {
  return (
    <main className={styles.page}>
      <article className={styles.hero}>
        <h1>Project Catalyst<span className={styles.dot}>.</span></h1>
        <div className="max-w-xl">
          <p>Morgan 6 is planning a tandem skydive drawing for SOF Week 2027.</p>
          <p>Participants will be able to earn tokens by inviting friends, answering surveys and completing photo challenges.</p>
          <p>Registration hasn’t opened yet.</p>
        </div>
        <div className={styles.actions}>
          <CampaignLink href="/">← Back to app options</CampaignLink>
        </div>
      </article>
    </main>
  );
}
