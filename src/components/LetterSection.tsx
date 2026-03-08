const LetterSection = () => {
  return (
    <section className="pb-24 px-4 max-w-2xl mx-auto">
      <div className="bg-card border border-primary/40 rounded-sm p-8 sm:p-12 box-glow-red relative">
        {/* Decorative corner marks */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-primary/60" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-primary/60" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-primary/60" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-primary/60" />

        <h2 className="font-heading text-2xl sm:text-3xl text-primary text-glow-red text-center mb-6 tracking-wider">
          Feliz Dia das Mulheres
        </h2>

        <div className="space-y-4 text-foreground/80 leading-relaxed text-sm sm:text-base">
          <p>
            Sei que as fotos foram as mais zoadas possíveis, mas é assim que eu
            te amo, você sendo você. Hoje é um dia para celebrar a mulher
            incrível que você é, e eu me sinto tão sortudo por ter você na minha
            vida.
          </p>
          <p>
            Cada momento ao seu lado é uma página da história mais bonita que eu
            poderia viver. Obrigado por ser minha parceira. Você é minha
            inspiração, minha força e meu amor.
          </p>
          <p>
            Sei que você vai achar o parágrafo anterior brega, ou todo esse
            presente kakaka, mas quero que saiba que eu te amo, infelizmente
            ainda estamos em um momento difícil, mas iremos passar por tudo isso
            e construir algo lindo.
          </p>
          <p>Feliz dias das mulheres!</p>
          <p className="text-right font-heading text-accent text-lg mt-8">
            Com todo meu amor ❤
          </p>
        </div>
      </div>
    </section>
  );
};

export default LetterSection;
