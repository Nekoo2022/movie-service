import * as dotenv from 'dotenv'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import { categories } from './drizzle/schema/categories.schema'
import { movies } from './drizzle/schema/movies.schema'

dotenv.config()

const CATEGORIES = [
	{
		title: 'Классика',
		slug: 'classic'
	},
	{
		title: 'Гоночные фильмы',
		slug: 'racing'
	},
	{
		title: 'Кино балабанова',
		slug: 'balabanov'
	}
]

const MOVIES = [
	{
		title: 'Крёстный отец',
		slug: 'the-godfather',
		description:
			'Американская мафия. Сила семьи. Драма о том, как сын дона Корлеоне втягивается в мир, где правят честь и кровь',
		poster: '/posters/the-godfather.webp',
		banner: '/banners/the-godfather.webp',
		duration: 175,
		releaseDate: null,
		releaseYear: 1972,
		ratingAge: 16,
		country: 'США',
		category: 'classic'
	},
	{
		title: 'Апокалипсис сегодня',
		slug: 'apocalypse-now',
		description:
			'Вьетнамская война глазами американского офицера, отправленного на опасную миссию вглубь вражеской территории.',
		poster: '/posters/apocalypse-now.webp',
		banner: '/banners/apocalypse-now.webp',
		duration: 147,
		releaseDate: null,
		releaseYear: 1979,
		ratingAge: 16,
		country: 'США',
		category: 'classic'
	},
	{
		title: 'Cargo 200',
		slug: 'cargo-200',
		description:
			'Советская драма о жестокости и коррупции 1980-х годов, показывающая человеческую природу без прикрас.',
		poster: '/posters/cargo-200.webp',
		banner: '/banners/cargo-200.webp',
		duration: 95,
		releaseDate: null,
		releaseYear: 2007,
		ratingAge: 18,
		country: 'Россия',
		category: 'classic'
	},
	{
		title: 'F1: Гонка',
		slug: 'f1',
		description:
			'Документальная хроника о гонках Формулы-1, жизни гонщиков и их борьбе за скорость и победу.',
		poster: '/posters/f1.webp',
		banner: '/banners/f1.webp',
		duration: 120,
		releaseDate: null,
		releaseYear: 2019,
		ratingAge: 12,
		country: 'Международный',
		category: 'racing'
	},
	{
		title: 'Форсаж: Токийский дрифт',
		slug: 'fast-and-furious-tokyo-drift',
		description:
			'Уличные гонки в Токио, где главный герой погружается в мир дрифта и криминала.',
		poster: '/posters/fast-and-furious-tokyo-drift.webp',
		banner: '/banners/fast-and-furious-tokyo-drift.webp',
		duration: 104,
		releaseDate: null,
		releaseYear: 2006,
		ratingAge: 16,
		country: 'США',
		category: 'racing'
	},
	{
		title: 'Ford против Ferrari',
		slug: 'ford-v-ferrari',
		description:
			'История противостояния двух автогигантов на гонках Ле-Мана в 1960-х годах.',
		poster: '/posters/ford-v-ferrari.webp',
		banner: '/banners/ford-v-ferrari.webp',
		duration: 152,
		releaseDate: null,
		releaseYear: 2019,
		ratingAge: 12,
		country: 'США',
		category: 'racing'
	},
	{
		title: 'Форрест Гамп',
		slug: 'forrest-gump',
		description:
			'История жизни простого американца, который невольно становится свидетелем и участником ключевых событий истории.',
		poster: '/posters/forrest-gump.webp',
		banner: '/banners/forrest-gump.webp',
		duration: 142,
		releaseDate: null,
		releaseYear: 1994,
		ratingAge: 12,
		country: 'США',
		category: 'classic'
	},
	{
		title: 'Славные парни',
		slug: 'goodfellas',
		description:
			'История мафии глазами человека, который всю жизнь пытался выжить среди преступного мира Нью-Йорка.',
		poster: '/posters/goodfellas.webp',
		banner: '/banners/goodfellas.webp',
		duration: 146,
		releaseDate: null,
		releaseYear: 1990,
		ratingAge: 16,
		country: 'США',
		category: 'classic'
	},
	{
		title: 'Интерстеллар',
		slug: 'interstellar',
		description:
			'Группа исследователей отправляется через червоточину, чтобы спасти человечество от гибели на Земле.',
		poster: '/posters/interstellar.webp',
		banner: '/banners/interstellar.webp',
		duration: 169,
		releaseDate: new Date('2025-12-31'),
		releaseYear: 2014,
		ratingAge: 12,
		country: 'США',
		category: null
	},
	{
		title: 'Мидсоммар',
		slug: 'midsommar',
		description:
			'Группа друзей приезжает в Швецию на редкий фестиваль, который превращается в кошмарную церемонию.',
		poster: '/posters/midsommar.webp',
		banner: '/banners/midsommar.webp',
		duration: 148,
		releaseDate: null,
		releaseYear: 2019,
		ratingAge: 18,
		country: 'США',
		category: null
	},
	{
		title: 'Однажды в Америке',
		slug: 'once-upon-a-time-in-america',
		description:
			'Эпическая история о жизни и дружбе двух гангстеров в Нью-Йорке на протяжении десятилетий.',
		poster: '/posters/once-upon-a-time-in-america.webp',
		banner: '/banners/once-upon-a-time-in-america.webp',
		duration: 229,
		releaseDate: null,
		releaseYear: 1984,
		ratingAge: 16,
		country: 'США',
		category: 'classic'
	},
	{
		title: 'Оппенгеймер',
		slug: 'oppenheimer',
		description:
			'Жизнь Дж. Роберта Оппенгеймера и создание атомной бомбы в рамках Манхэттенского проекта.',
		poster: '/posters/oppenheimer.webp',
		banner: '/banners/oppenheimer.webp',
		duration: 180,
		releaseDate: null,
		releaseYear: 2023,
		ratingAge: 16,
		country: 'США',
		category: null
	},
	{
		title: 'Человек-паук: Через вселенные',
		slug: 'spider-man-into-the-spider-verse',
		description:
			'Подросток-паук из Нью-Йорка сталкивается с альтернативными вселенными, где существуют другие версии Человека-паука.',
		poster: '/posters/spider-man-into-the-spider-verse.webp',
		banner: '/banners/spider-man-into-the-spider-verse.webp',
		duration: 117,
		releaseDate: null,
		releaseYear: 2018,
		ratingAge: 12,
		country: 'США',
		category: 'animation'
	},
	{
		title: 'Крёстный отец 2',
		slug: 'the-godfather-2',
		description:
			'Продолжение истории семьи Корлеоне, история власти и предательства в мире мафии.',
		poster: '/posters/the-godfather-2.webp',
		banner: '/banners/the-godfather-2.webp',
		duration: 202,
		releaseDate: null,
		releaseYear: 1974,
		ratingAge: 16,
		country: 'США',
		category: 'classic'
	},
	{
		title: 'Зелёная миля',
		slug: 'the-green-mile',
		description:
			'История заключённого с необычным даром, чьи действия меняют жизни людей на смертной казни.',
		poster: '/posters/the-green-mile.webp',
		banner: '/banners/the-green-mile.webp',
		duration: 189,
		releaseDate: null,
		releaseYear: 1999,
		ratingAge: 16,
		country: 'США',
		category: null
	},
	{
		title: 'Побег из Шоушенка',
		slug: 'the-shawshank-redemption',
		description:
			'История дружбы и надежды двух заключённых в тюрьме Шоушенк.',
		poster: '/posters/the-shawshank-redemption.webp',
		banner: '/banners/the-shawshank-redemption.webp',
		duration: 142,
		releaseDate: null,
		releaseYear: 1994,
		ratingAge: 16,
		country: 'США',
		category: 'classic'
	},
	{
		title: 'Шоу Трумана',
		slug: 'the-truman-show',
		description:
			'Человек обнаруживает, что вся его жизнь — это телешоу, и пытается выбраться из мира иллюзий.',
		poster: '/posters/the-truman-show.webp',
		banner: '/banners/the-truman-show.webp',
		duration: 103,
		releaseDate: null,
		releaseYear: 1998,
		ratingAge: 12,
		country: 'США',
		category: null
	},
	{
		title: 'Самый быстрый индиец',
		slug: 'the-worlds-fastest-indian',
		description:
			'История Невила Хэйса, который устанавливает мировой рекорд скорости на мотоцикле.',
		poster: '/posters/the-worlds-fastest-indian.webp',
		banner: '/banners/the-worlds-fastest-indian.webp',
		duration: 127,
		releaseDate: null,
		releaseYear: 2005,
		ratingAge: 12,
		country: 'Новая Зеландия',
		category: null
	},
	{
		title: 'Топ Ган: Мэверик',
		slug: 'top-gun-maverick',
		description:
			'Легендарный пилот возвращается в учебную школу для нового поколения летчиков.',
		poster: '/posters/top-gun-maverick.webp',
		banner: '/banners/top-gun-maverick.webp',
		duration: 131,
		releaseDate: null,
		releaseYear: 2022,
		ratingAge: 12,
		country: 'США',
		category: null
	}
]

const pool = new Pool({
	host: process.env.DATABASE_HOST,
	port: Number(process.env.DATABASE_PORT),
	user: process.env.DATABASE_USERNAME,
	password: process.env.DATABASE_PASSWORD,
	database: process.env.DATABASE_NAME
})

async function main() {
	const client = await pool.connect()

	const db = drizzle(client)

	console.log('Seeding categories...')

	await db
		.insert(categories)
		.values([...CATEGORIES])
		.onConflictDoNothing()

	const dbCategories = await db.select().from(categories)

	const categoryMap = new Map(dbCategories.map((c) => [c.slug, c.id]))

	console.log('Seeding movies...')

	await db
		.insert(movies)
		.values(
			MOVIES.map((movie) => ({
				...movie,
				categoryId: movie.category
					? (categoryMap.get(movie.category) ?? null)
					: null
			}))
		)
		.onConflictDoNothing()

	console.log('Migrations completed!')

	client.release()
	process.exit(0)
}

main()
