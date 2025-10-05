import Section from "../../components/Section/Section"
import styles from "./About.module.css"

import photo from "./../../assets/me.png"
import Typewriter from "../../components/Typewriter/Typewriter";

export default function About(){
    return(
        <Section id="about" className={styles.heroSection}>
            <div className={styles.grid}>
                
                {/** LEFT */}

                <div className={styles.left}>

                    
                    <Typewriter />
                    

                </div>
                {/** RIGHT */}

                <div className={styles.right}>
                    <img
                        src={photo}
                        alt="Camila Portrait"
                        className={styles.photo}
                        loading="eager"
                    />
                </div>
            </div>
        </Section>
    );
}