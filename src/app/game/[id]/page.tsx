import { GameProps } from "@/utils/types/games"
import { redirect } from "next/navigation"
import Image from "next/image"
import { Container } from "@/components/container"
import { Label } from "./components/lavel"
import { GameCard } from "@/components/GameCard"
import { Metadata } from "next"

export async function generateMetadata({ params }: {params: {id: string}}): Promise<Metadata>{
    const {id} = await params

    try{
        const response: GameProps = await fetch(`${process.env.NEXT_API_URL}/next-api?api=game&id=${id}`, { next: {revalidate: 60}})
        .then((res) => res.json())
        .catch(() => {
            return{title: "DalyGames - Descubra jogos incríveis para se divertir"}
        })

        return {
            title: `DalyGames - ${response.title}`,
            description: `${response.description.slice(0, 100)}...`,
            openGraph: {
                title: `DalyGames - ${response.title}`,
                images: [response.image_url]
            }
        }

    }
    catch(error) {return {title: "DalyGames - Descubra jogos incríveis para se divertir"}}
}

async function getData(id: string){
    try{
        const res = await fetch(`${process.env.NEXT_API_URL}/next-api?api=game&id=${id}`, { next: {revalidate: 60}})
        return res.json()

    }
    catch(error) {throw new Error("Failed to fetch data game")}
}

async function getGameSorted(){
    try{
        const  res = await fetch(`${process.env.NEXT_API_URL}/next-api/?api=game_day`, { cache: "no-store"})
        return res.json()
    }
    catch(error){
    throw new Error("Failed to fetch data")
    }
}

export default async function GameDetail({params}: {params: Promise<{id: string}>}){
    const id = await (await params).id
    const game: GameProps = await getData(id)
    const sortedGame: GameProps = await getGameSorted()

    if(!game) {redirect("/")}

    console.log(game)

    return(
        <main className="w-full text-black">
                <Container>
            <div className="bg-black h-80 sm:h-96 w-full relative rounded-lg">
                <Image
                className="w-full h-80 sm:h-96 opacity-80 rounded-lg"
                src={game.image_url}
                alt={game.title}
                priority={true}
                fill={true}
                quality={100}
                objectFit="cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 44vw"
                />
            </div>
                <h1 className="font-bold text-xl my-4">{game.title}</h1>
                <p>{game.description}</p>

                <h2 className="font-bold text-lg mt-7 mb-2">Plataformas</h2>
                <div className="flex gap-2 flex-wrap">
                    {game.platforms.map((platforms) => (
                        <Label key={platforms} name={platforms}/>
                    ))}
                </div>
                <h2 className="font-bold text-lg mt-7 mb-2">Categorias</h2>
                <div className="flex gap-2 flex-wrap">
                    {game.categories.map((category) => (
                        <Label key={category} name={category}/>
                    ))}
                </div>

                <p className="mt-7 mb-2"><strong>Data de lançamento: </strong>{game.release}</p>

                <h2 className="font-bold text-lg mt-7 mb-2">Jogo recomendado:</h2>
                <div className="flex">
                    <div className="grow">
                        <GameCard data={sortedGame}/>
                    </div>
                </div>
            </Container>
        </main>
    )
}