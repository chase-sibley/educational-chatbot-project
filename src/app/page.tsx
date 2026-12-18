import Link from "next/link";
import "./home.css"

export default function HomePage() {

    return (

        <main className="home-main">

            <section className="home-top">

                <h1 className="home-title">Network and Computer Security Revision Tutor</h1>

                <p className="home-desc">

                    Network and Computer Security AI chatbot. Optimised for student learning and revision.
                    Designed to ask questions, give hints, explain concept and break down difficult problems,
                    so that you can understand course content better without getting straight answers.

                </p>

                <div className="home-select">

                    <Link

                        href="/chat"

                        className="home-chat"

                    >

                        Start chatting

                    </Link>

                    <Link

                        href="/guide"

                        className="home-guide"

                    >

                      How to use it 

                    </Link>  

                </div>

            </section>


            <section className="home-cards">

                <div className="home-card">

                    <h2>Explain Concepts</h2>

                    <p>
                      
                        Ask to explain different topics in the module and get well structured answers.
                      
                    </p>

                </div>

                <div className="home-card">

                    <h2>Practise questions</h2>

                    <p>
                      
                        Complete quizzes on topics and get feedback.
                      
                    </p>

                </div>

                <div className="home-card">

                    <h2>Guided help</h2>

                    <p>
                      
                        The AI tutor guides you towards the answer by asking questions and providing hints.

                    </p>

                </div>

            </section>

            <footer className="flex flex-wrap gap-6 text-base underline opacity-90">

                <Link href="/about">About this study</Link>

                <Link href="/privacy">Privacy</Link>

                <Link href="/contact">Report a problem</Link>

            </footer>

        </main>

  );

}
