import { permanentRedirect } from 'next/navigation';
export default function PrivacyRedirect() {
	permanentRedirect('/pt-br/politica-de-privacidade');
}
