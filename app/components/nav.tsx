import React from "react";

import Link from "next/link";

const Nav = () => {
	return (
		<nav>
			<ul>
				<li>
					<Link href="/">Home</Link>
				</li>
				<li>
					<Link href="/Test">About</Link>
				</li>
			</ul>
		</nav>
	);
};

export default Nav;
