import Footer from '../components/footer';
import Meta from '../components/meta';

import layoutStyles from './layout.module.css';

import localFont from "next/font/local";

const notoSansJP = localFont({
  src: "./../../../public/assets/fonts/NotoSansJP-Regular.ttf",
  fallback: [
    "Noto Sans JP",
    "Yu Gothic",
    "Meiryo",
    "sans-serif",
  ],
});

export default function Layout({ children }) {
	return (
		<div className={layoutStyles.main_container}>
			<Meta />
			<div
				className={
					layoutStyles.main + ' ' + noto.className + ' min-h-screen'
				}
			>
				<main>{children}</main>
				<Footer />
			</div>
		</div>
	);
}
