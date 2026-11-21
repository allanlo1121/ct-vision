import localFont from "next/font/local"

// export const geistSans = localFont({
//     src: "../fonts/Geist.woff2",
//     variable: "--font-geist-sans",
//     display: "swap",
// })

// export const geistMono = localFont({
//     src: "../fonts/GeistMono.woff2",
//     variable: "--font-geist-mono",
//     display: "swap",
// })



export const notoSans = localFont({
    src: [
        {
            path: '../fonts/noto-sans-sc/noto-sans-sc-v38-chinese-simplified_latin-regular.woff2',
            weight: '400',
            style: 'normal',
        },
        {
            path: '../fonts/noto-sans-sc/noto-sans-sc-v38-chinese-simplified_latin-700.woff2',
            weight: '700',
            style: 'normal',
        },
        {
            path: '../fonts/noto-sans-sc/noto-sans-sc-v38-chinese-simplified_latin-900.woff2',
            weight: '900',
            style: 'normal',
        },
    ],
    variable: "--font-noto-sans",
    display: "swap",
})