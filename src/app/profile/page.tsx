import { Container } from "@/components/container";
import Image from "next/image";
import userImg from "../../../public/user.png"
import { FaShareAlt } from "react-icons/fa";
import { Favoritecard } from "./components/favorite";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "DalyGames - Meu perfil",
    description: "Perfil do usuário na plataforma DalyGames"
}

export default function Profile(){
    return(
        <main className="w-full text-black">
            <Container>
                <section className="mt-8 mb-6 flex flex-col items-center justify-between relative gap-3 sm:flex-row">

                    <div className="w-full flex items-center gap-4 text-lg flex-col sm:flex-row justify-center sm:justify-normal">
                        <Image
                        src={userImg}
                        alt="Imagem de pérfil do usuário"
                        className="rounded-full w-56 h-56 object-cover"
                        />

                        <h1 className="font-bold text-2xl whitespace-nowrap">Admin</h1>
                    </div>

                    <div className="self-start gap-3 flex items-center justify-center not-sm:mt-2 not-sm:self-auto">
                        <button className=" bg-gray-700 px-4 py-3 rounded-lg text-white cursor-pointer">
                            Configurações
                        </button>
                        <button className=" bg-gray-700 px-4 py-3 rounded-lg cursor-pointer">
                            <FaShareAlt size={24} color="#FFF"/>
                        </button>
                    </div>
                </section>

                <section className="flex flex-wrap gap-5 flex-col md:flex-row">
                    <div className="grow flex-wrap">
                        <Favoritecard />
                    </div>
                    <div className="grow flex-wrap">
                        <Favoritecard />
                    </div>
                    <div className="grow flex-wrap">
                        <Favoritecard />
                    </div>
                </section>
            </Container>
        </main>
    )
}