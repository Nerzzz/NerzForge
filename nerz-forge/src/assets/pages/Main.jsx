import { useEffect, useState } from "react"

function Main() {

    const [greeting, setGreeting] = useState(null);

    useEffect(() => {
        fetch("random_features/greetings.json")
        .then(res => res.json())
        .then(data => {
            const greetingsList = Object.values(data.greetings);
            const greeting = greetingsList[Math.floor(Math.random() * greetingsList.length)];
            setGreeting(greeting);
        });
    }, []);

    return (
        <main className='w-full px-[32pt] py-10'>
            <section>
                {greeting && (<h1 className='font-semibold text-[24pt]'>{greeting.message}</h1>)}
                <p className={greeting && greeting.code != "pt" ? 
                    "block -mt-2 opacity-60" 
                    : "hidden"}>~ Bem-vindo(a)!</p>
                <p className='lg:w-[60%] mt-4'>Prazer, meu nome é Guilherme, e esse é meu portfólio e repositório de projetos. Aqui você encontrará informações relevantes sobre meu trabalho como desenvolvedor, bem como todas as coisas legais que  construí durante a minha jornada.</p>
                <button className='mt-10 hover:scale-[0.95] duration-200'>Ver projetos</button>
            </section>
            <section className='mt-4'>
                <a href="">
                
                </a>
            </section>
        </main>
    )
}

export default Main