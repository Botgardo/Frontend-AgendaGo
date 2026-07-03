import FormEmail from "@/src/components/ui/FormEmail"

export default function Hero() {
    return (
    <section className={`min-h-screen hero flex flex-col justify-center items-center relative overflow-hidden px-6 py-25 bg-purple-hero`}>
        <div className="">
            <h1 className={`font-sora text-hero font-extrabold relative text-center`}>Tu negocio digitalizado<br/>de manera <em className="not-italic bg-gradient-to-r from-primary-800 to-primary-300 bg-clip-text text-transparent">profesional</em></h1>
            <p className={`relative text-subtitle text-center text-muted mt-3 max-w-130 mx-auto`}>Comienza a utilizar las herramientas más modernas para administrar tu negocio y crecer.</p>
        </div>
        <FormEmail/>
    </section>
    )
}
      