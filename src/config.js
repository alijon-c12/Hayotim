/**
 * Maktub va YouTube musiqa sozlamalari.
 *
 * youtubeVideoId: YouTube linkdagi `v=` dan keyingi ID (ud49OArJsys)
 * startSeconds:   "anche se già lo sai, quello che ti dirò: Я тебя люблю..."
 *                 joyi boshlanadigan soniya (1:47 -> 107).
 */
export const LETTER_CONFIG = {
  intro: {
    greeting: 'Salom qadrligim,',
    question: 'maktubni ochishga tayyormisiz?',
    buttonText: 'Maktubni ochish',
  },
  title: 'Salom Azizim!',
  paragraphs: [
    'Siz hayotimga kirib keldingiz va men butunlay o‘zgardim. Siz bilan tanishganimizga ko‘p bo‘lmadi, lekin siz meni yuragimdan joy olishga ulgurdingiz.',
    'Ochig‘ini aytsam, men sizni yaxshi ko‘rib qoldim va siz hayotimga kirib kelganingizdan so‘ng boshqalarning qizig‘i ham qolmadi.',
    'To‘g‘ri, men sizdan kichkinadurman, lekin siz shuni unutmang:',
  ],
  finalLine: 'Men Sizni Sevaman.',
  music: {
    title: 'Yes, Yes, I Love You',
    youtubeVideoId: 'ud49OArJsys',
    startSeconds: 107, // <-- 1:47 ("anche se già lo sai, quello che ti dirò...")
  },
};
