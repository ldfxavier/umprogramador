'use client';
import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import type { Locale } from '@/content/types';
import { ui } from '@/content/ui';
export function CopyCredential({
	code,
	locale,
}: {
	code: string;
	locale: Locale;
}) {
	const [state, setState] = useState<'idle' | 'copied' | 'error'>('idle');
	return (
		<div className="credential-code">
			<code>{code}</code>
			<button
				type="button"
				aria-label={ui.copy[locale]}
				onClick={async () => {
					try {
						await navigator.clipboard.writeText(code);
						setState('copied');
					} catch {
						setState('error');
					}
				}}
			>
				{state === 'copied' ? (
					<Check size={16} aria-hidden="true" />
				) : (
					<Copy size={16} aria-hidden="true" />
				)}
			</button>
			<span role="status">
				{state === 'copied'
					? ui.copied[locale]
					: state === 'error'
						? ui.copyError[locale]
						: ''}
			</span>
		</div>
	);
}
