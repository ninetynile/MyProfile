"use client";
import styles from "./nav.module.css";
import { navUtil } from "./nav.util";

export default function Nav() {
	const { goToHomePage } = navUtil();

	return (
		<nav className={styles.nav}>
			<div className={styles.logo} onClick={goToHomePage}>
				Profile
			</div>
		</nav>
	);
}
