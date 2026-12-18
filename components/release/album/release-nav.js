import LocaleSwitcher from '../../locale-switcher';
import Link from 'next/link';
import Image from 'next/image';
import React from 'react';

export default function ReleaseNav({ extraLogo, ...props }) {
	return (
		<div {...props}>
			<header className="container mx-auto px-4">
				<div className="flex justify-between items-center">
					<div className="flex items-center gap-4">
						<Link href="/" class="pt-4">
							<Image
								src="/assets/Logo_Orange_Transparent.png"
								width={100}
								height={100}
								alt="CounterfestRecords"
								quality={100}
							/>
						</Link>
						{extraLogo}
					</div>
					<div className="flex items-center bg-neutral-700/50 rounded-lg p-2">
						<LocaleSwitcher />
					</div>
				</div>
			</header>
		</div>
	);
}
