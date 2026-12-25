import hero from '../assets/img/hero.jpg'
import v1 from '../assets/img/v1.jpg'
import v2 from '../assets/img/v2.jpg'
import v3 from '../assets/img/v3.jpg'
import whiteness from '../assets/img/whiteness.jpg'
import pack from '../assets/img/pack.jpg'
import bags from '../assets/img/bags.jpg'
import cases from '../assets/img/cases.jpg'
import other from '../assets/img/other.jpg'
import hahnemuhle from '../assets/img/hahnemuhle.jpg'
import canson from '../assets/img/canson.jpg'
import royalTalens from '../assets/img/royal-talens.jpg'
import fabriano from '../assets/img/fabriano.jpg'
import sketchbook from '../assets/img/sketchbook.jpg'
import { FacebookIcon, TwitterIcon, InstagramIcon, YoutubeIcon } from '../components/Icons'

export const navItems = [
  { label: 'Продукция', href: '#products' },
  { label: 'Материалы', href: '#materials' },
  { label: 'О нас', href: '#about' },
  { label: 'Контакты', href: '#contacts' },
]

export const heroContent = {
  title: 'Простые вещи.\nИз бумаги',
  text: 'Бума́га (предположительно от итал. bombagia, первоисточником же считается иранский) — волокнистый материал с минеральными добавками.',
  buttonText: 'Каталог',
  buttonHref: '#products',
  image: hero,
}

export const features = [
  { version: 'V.1', text: 'Результат вашего обучения', image: v1 },
  { version: 'V.2', text: 'Результат вашего обучения', image: v2 },
  { version: 'V.3', text: 'Результат вашего обучения', image: v3 },
]

export const info = {
  title: 'Максимальная\nбелизна',
  paragraphs: [
    'Для повышения белизны, гладкости и мягкости в состав бумажной массы вводят белые минеральные вещества: мел, тальк, каолин и др. Эта операция называется наполнением.',
    'Отлив бумажного листа осуществляют на бумагоделательной машине, важнейшей частью которой является непрерывно движущаяся (как транспортер) металлическая или капроновая сетка.',
  ],
  image: whiteness,
}

export const products = [
  {
    title: 'Упаковка',
    circulation: 'Тираж: от 50 штук',
    description: 'Сделано из крафт-бумаги или плотного картона. Упаковки имеют различные формы и расцветки, изготовим форму под заказ.',
    image: pack,
  },
  {
    title: 'Пакеты',
    circulation: 'Тираж: от 200 штук',
    description: 'С прямоугольным дном. От 10 см до 60 см по высоте. Материалы: картон, крафт-бумага. Различные расцветки и дизайн.',
    image: bags,
  },
  {
    title: 'Кейсы',
    circulation: 'Тираж: от 30 штук',
    description: 'Подойдет для документов и других бумаг. Различные расцветки, размеры и плотность. Материал: прессованная бумага.',
    image: cases,
  },
  {
    title: 'Другие изделия',
    circulation: 'Тираж: от 100 штук',
    description: 'Нестандартные упаковки, кейсы и другие изделия различных размеров и конфигураций. Изготовим в кратчайшие сроки.',
    image: other,
  },
]

export const brands = [
  { name: 'Hahnemühle', logo: hahnemuhle },
  { name: 'Canson', logo: canson },
  { name: 'Royal Talens', logo: royalTalens },
  { name: 'Fabriano', logo: fabriano },
]

export const promo = {
  title: 'Simple скетчбук',
  text: '80 листов, твердая обложка, бумага Fabriano 200 г/м². Подойдет и для графики и для акварели. Для самых смелых творческих замыслов!',
  buttonText: 'Купить',
  buttonHref: '#buy',
  image: sketchbook,
}

export const socials = [
  { name: 'Facebook', href: '#', Icon: FacebookIcon },
  { name: 'Twitter', href: '#', Icon: TwitterIcon },
  { name: 'Instagram', href: '#', Icon: InstagramIcon },
  { name: 'YouTube', href: '#', Icon: YoutubeIcon },
]

export const copyright = 'SIMPLE © 2021'
