import img1 from "@/img/debsImg1.jpeg";
import img2 from "@/img/debsImg2.jpeg";
import img3 from "@/img/debsImg3.jpeg";
import img4 from "@/img/debsImg4.jpeg";
import img5 from "@/img/debsImg5.jpeg";
import img6 from "@/img/debsImg6.jpeg";
import img7 from "@/img/debsImg7.jpeg";

const timelineData = [
  {
    title: "Deborah Barbosa de Lima",
    description:
      "Deborah Barbosa de Lima, a mulher mais linda do mundo, nascida em Vilhena–RO, integrante do maior grupo de skate, o SK8. Uma mulher empática, de coração doce, cuja presença ao meu lado transformou minha forma de enxergar a vida, tornando-a muito melhor.",
    image: img1,
  },
  {
    title: "O amor que sempre sonhei",
    description:
      "Com você, encontrei o amor que sempre procurei: um amor que não se manifesta apenas nos momentos bons, mas em todos eles. Um amor presente na simplicidade, que resiste à distância e que se fortalece simplesmente em estar ao seu lado.",
    image: img2,
  },
  {
    title: "Parceria",
    description:
      "Ao seu lado estou tendo a oportunidade de vivênciar um amor de parceria, aquele amor que não liga em dormir em uma cama de solteiro, aquele amor que se dedica para que estejamos juntos.",
    image: img3,
  },
  {
    title: "Simplicidade",
    description:
      "Ao seu lado descobri que mesmo sem dinheiro ainda pode exisitir amor, não te dei aliança de R$ 3000,00, não pude levar em resturante caro, mas eu sentia que dando meu melhor naquele momento você ficaria, você me amaria.",
    image: img4,
  },
  {
    title: "Você me cativou",
    description:
      "Ao conhecer Deborah Barbosa de Lima, fui cativado pela sua beleza, pela sua pessoa, me fez replanejar toda minha vida, para que eu pudesse ter a oportunidade de estar ao seu lado, e hoje estou tendo a oportunidade de viver um amor que me faz sentir o homem mais feliz do mundo.",
    image: img5,
  },
  {
    title: "Eu te amo",
    description:
      "Meu amor, eu te amo, você me fez amar dirigir, coisa que odiava, você me fez amar momentos além de trabalho, só sabia trabalhar, você me fez amar a vida, me fez amar o amor, me fez sentir bem em estar ao lado de alguém, eu te amo.",
    image: img6,
  },
  {
    title: "Hoje e sempre",
    description:
      "Hoje vejo minha vida, tudo que mais quero é estar ao seu lado, mesmo que neste momento não seja possível, mesmo que tenhamos que passar por moemntos difíceis, no fundo amo cada discussão, cada briga, porque sei que no final de tudo isso, o que mais quero é estar ao seu lado, hoje e sempre.",
    image: img7,
  },
];

const TimelineSection = () => {
  return (
    <section id="timeline" className="py-20 px-4 max-w-5xl mx-auto">
      <h2 className="font-heading text-3xl sm:text-4xl text-center text-primary text-glow-red mb-16 tracking-wider">
        Nossa História
      </h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/50 md:-translate-x-px" />

        {timelineData.map((item, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row items-start md:items-center mb-16 ${
                isLeft ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Node dot */}
              <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary rounded-full -translate-x-1/2 mt-6 md:mt-0 z-10 box-glow-red" />

              {/* Card */}
              <div
                className={`ml-10 md:ml-0 md:w-[45%] ${
                  isLeft ? "md:pr-12 md:mr-auto" : "md:pl-12 md:ml-auto"
                }`}
              >
                <div className="group bg-card border border-border rounded-sm p-4 hover:border-primary/60 hover:box-glow-red transition-all duration-500 hover:-translate-y-1">
                  <div className="aspect-video rounded-sm overflow-hidden mb-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-heading text-lg text-accent mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TimelineSection;
