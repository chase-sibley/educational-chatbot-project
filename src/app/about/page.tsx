import Link from "next/link";
import "./about.css"

export default function About_Page() {

    return (

        <main className="about-main">

            <section className="about-intro">

                <h1>About this study</h1>

                <p>

                    More and more students are using GenAI in
                    their studies to generate ideas, plan work, or generate content to help them complete their work. A Large Language
                    Model uses its large neural network to generate responses to prompts based on its training data, which limits its ability to
                    specialise in certain subject domains. With careful prompt engineering and other optimisation techniques, it is possible to 
                    create a chatbot that will play the role of a tutor. Having a GenAI work as a tutor rather than a virtual assistant can
                    influence a student's ability to learn, acting as a guide that can lead a student to an answer, rather than just providing
                    it instantly. The chatbot takes into consideration various perceptions in education to ensure that is an 
                    effective tutor that meets the needs of both the teacher and the student.

                </p>

            </section>

            <section className="about-cards">

                <div className="about-card">

                    <h2>Optimisation</h2>

                    <p>

                        The chatbot has been engineered with careful prompts and examples that change its behaviour to act like a tutor in
                        a student-teacher relationship. It uses effective teaching techniques, as well as providing real-time feedback on your
                        answers. The chatbot is equipped with a database filled with up-to-date lecture notes, slides and exam questions in Network and Computer
                        Security, making its responses more in scope with the course content.

                    </p>

                </div>

                <div className="about-card">

                    <h2>Research</h2>

                    <p>

                        Conducted research for the project looks at different aspects of incorporating a GenAI LLM into universities, including:

                    </p>

                    <ul>

                        <li>the surrounding perceptions of teachers and students, making certain the LLM is adopted to meet the educational needs and standards,</li>

                        <li>the different limitations of GenAI,</li>

                        <li>effective teaching methods for the chatbot to use,</li>

                        <li>different optimisation methods that can be used to make an LLM act as an educational leader,</li>

                        <li>the existing work of making an optimised LLM tutor</li>

                    </ul>

                </div>

                <div className="about-card">

                    <h2>Goal of study</h2>

                    <p>

                        The main goal of this study is to create an effective and user-friendly chatbot using different LLMs students can use and
                        experiment with, while also comparing different LLMs to view their effectiveness as a GenAI tutor. The LLMs will be 
                        separately tested by the developer to see if it is a useful tool for students in university studying Network and Computer 
                        Security. Students can use the deployed chatbot for their studies in Network and Computer Security as much as they like. 
                        They will be encouraged to complete a survey after deployment to express their opinions on how it affected their learning. 

                    </p>

                </div>

            </section>

            <div className="about-notice">

                By participating in this study, you are able to use the chatbot as much as you please, you can leave this study at any time if you wish
                by emailing ces257@exeter.ac.uk. Data collected from you will only be your name and email. 

            </div>

            <footer className="flex flex-wrap gap-6 text-base underline opacity-90">

                <Link href="/about">About this study</Link>

                <Link href="/privacy">Privacy</Link>

                <Link href="/contact">Report a problem</Link>

            </footer>

        </main>

    );


}