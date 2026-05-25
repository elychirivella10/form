/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites() {
        return [
            {
                source: '/api-sapi/:path*',
                destination: 'http://172.16.0.39/:path*',
            },
            {
                source: '/desarrollo-api/:path*',
                destination: 'https://desarrollo-siac.sapi.gob.ve/:path*',
            },
        ]
    },
};

export default nextConfig;
