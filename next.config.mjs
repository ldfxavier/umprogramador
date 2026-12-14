/** @type {import('next').NextConfig} */
const nextConfig = {
	poweredByHeader: false,
	experimental: { globalNotFound: true },
	images: { formats: ['image/avif', 'image/webp'] },
	async headers() {
		return [
			{
				source: '/resumes/:path*',
				headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
			},
		];
	},
};
export default nextConfig;
