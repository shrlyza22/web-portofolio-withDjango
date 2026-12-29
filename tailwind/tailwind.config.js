// Bangun ulang setelah menambah class Tailwind baru:
// npx tailwindcss@3 -c tailwind/tailwind.config.js -i tailwind/input.css -o myporto/static/tailwind.css --minify
module.exports = {
    content: ['./myporto/templates/**/*.html', './myporto/static/script.js'],
    theme: {
        extend: {
            colors: {
                marun: '#431a1f',
                bata: '#74303a',
                ceri: '#b02a47',
                pink: '#f5b8c0',
                blush: '#fbeced',
                sage: '#dfe8d9',
                daun: '#465c40',
            },
            fontFamily: {
                sans: ['"Instrument Sans"', 'sans-serif'],
                judul: ['Gabarito', 'sans-serif'],
            },
        },
    },
};
