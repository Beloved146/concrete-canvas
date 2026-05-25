import { useState } from "react"
import art1 from "./assets/harsha.jpeg"
import art2 from "./assets/art2.jpeg"
import art3 from "./assets/art3.jpeg"
import art4 from "./assets/art4.jpeg"
import art5 from "./assets/art5.jpeg"
import art6 from "./assets/art6.jpeg"
import art7 from "./assets/art7.jpeg"
import art8 from "./assets/art8.jpeg"
import art9 from "./assets/art9.jpeg"
import art10 from "./assets/art10.jpeg"
import art11 from "./assets/art11.jpeg"
import art12 from "./assets/art12.jpeg"
import art13 from "./assets/art13.jpeg"
import art14 from "./assets/art14.jpeg"
import art15 from "./assets/art15.jpeg"
import art16 from "./assets/art16.jpeg"
import art17 from "./assets/art17.jpeg"
import art18 from "./assets/art18.jpeg"
import art19 from "./assets/art19.jpeg"
import art20 from "./assets/art20.jpeg"
import art21 from "./assets/art21.jpeg"
import art22 from "./assets/art22.jpeg"
import art23 from "./assets/art23.jpeg"
import art24 from "./assets/art24.jpeg"
import art25 from "./assets/art25.jpeg"
import art26 from "./assets/art26.jpeg"
import art27 from "./assets/art27.jpeg"
import art28 from "./assets/art28.jpeg"
import art29 from "./assets/art29.jpeg"
import art30 from "./assets/art30.jpeg"
import art31 from "./assets/art31.jpeg"
import art32 from "./assets/art32.jpeg"
import art33 from "./assets/art33.jpeg"
import art34 from "./assets/art34.jpeg"
import art35 from "./assets/art35.jpeg"
import art36 from "./assets/art36.jpeg"
import Homeart from "./assets/homeart.jpeg"

export default function App() {
  const [selectedArt, setSelectedArt] = useState(null)
  const [showGallery, setShowGallery] = useState(false)

  const artworks = [
    {
      id: 1,
      title: "Moai Ascension",
      artist: "@harshana008752",
      category: "Handmade Art",
      image: art1,
      description:
        "This artwork portrays the builder mentality that Concrete embodies",
    },
    {
      id: 2,
      title: "Moai planting ",
      artist: "@Saad_sami56",
      category: "Concept Art",
      image: art2,
      description:
        "Even in a suit, he’s out here making the world greener 💚.",
    },
    {
      id: 3,
      title: "Bean locked in",
      artist: "@Yomnoo",
      category: "Hand sketch",
      image:
        art3,
      description:
        "Every small step matters.Every sketch, every idea, every late night session…",
    },
    {
      id: 4,
      title: "Moai Sketch series",
      artist: "@ox_elfawzan",
      category: "Hand sketch",
      image:
        art4,

      description:
        "The Moai-inspired Concrete figure sitting calmly in the center......",
    },
    {
      id: 5,
      title: "Moai Sketch series",
      artist: "@nevershamimg",
      category: "Hand Made art",
      image:
        art5,

      description:
        "The Moai-inspired Concrete figure sitting calmly in the center......",
    },
    {
      id: 6,
      title: "Moai Sketch series",
      artist: "@pinku_neel",
      category: "Hand Made art",
      image:
        art6,

      description:
        "Earning yield in DeFi shouldn’t feel like a second job.",
    },
    {
      id: 7,
      title: "Moai Sketch series",
      artist: "@sujon441",
      category: "Hand Made art",
      image:
        art7,

      description:
        "A peaceful sunset scene with the Concrete logo integrated into the character design representing calm.",
    },
    {
      id: 8,
      title: "Every vault is another brick.",
      artist: "@jisunk77",
      category: "Digital art",
      image:
        art8,

      description:
        "Every vault is another brick,Every strategy is another step forward.",
    },
    {
      id: 9,
      title: "Every vault is another brick.",
      artist: "@RehanK",
      category: "handmade art",
      image:
        art9,

      description:
        "The calm expression shows focus.The Concrete logo on the hat represents vision, loyalty, .",
    },
    {
      id: 10,
      title: "Vision in my eyes",
      artist: "@RehanK",
      category: "handmade art",
      image:
        art10,

      description:
        "Vision in my eyes. Strength in my hands. Concrete in my mindset.  .",
    },
    {
      id: 11,
      title: "Touch grass",
      artist: "@hana51024",
      category: "Handmade piece",
      image:
        art11,

      description:
        "Touch grass” isn’t just a meme here, it’s a reminder to slow down, create  .",
    },
    {
      id: 12,
      title: "Touch grass",
      artist: "@goyalbh143",
      category: "Handmade art",
      image:
        art12,

      description:
        "No boundaries define art Loving how this artwork intertwines nature...  .",
    },
    {
      id: 13,
      title: "From pandan leaves.",
      artist: "@hana51024",
      category: "Handmade art",
      image:
        art13,

      description:
        "Not just with my hands, but with patience, effort, and genuine belief in Concrete. .",
    },
    {
      id: 14,
      title: "Grand rising",
      artist: "@v_3394",
      category: "Digital art",
      image:
        art14,

      description:
        "New morning, new DeFi opportunities........ .",
    },
    {
      id: 15,
      title: " Decorative lamp ",
      artist: "@hana51024",
      category: "Handmade art",
      image:
        art15,

      description:
        "Day will come and go again.No matter where, no matter how.",
    },
    {
      id: 16,
      title: " Concrete  ",
      artist: "@Chathura_mcq",
      category: "Handmade art",
      image:
        art16,

      description:
        "Concrete is more than a DeFi  Project . it’s energy, culture, movement, and.",
    },
    {
      id: 17,
      title: " Consistency  ",
      artist: "@BHero461997",
      category: "Handmade art",
      image:
        art17,

      description:
        "The person who keeps trying every single day will succeed in the end.",
    },
    {
      id: 18,
      title: "Concrete isn’t just stone ",
      artist: "@BHero461997",
      category: "Handmade art",
      image:
        art18,

      description:
        "You don’t have to be loud just stay solid in who you are.",
    },
    {
      id: 19,
      title: "Your moai poet ",
      artist: "@Oyiza186372",
      category: "Handmade art",
      image:
        art19,

      description:
        "For the love of Concrete,I see a project that is not only chasing yield",
    },
    {
      id: 20,
      title: "Flowers may wilt ",
      artist: "@hana51024",
      category: "Handmade art",
      image:
        art20,

      description:
        "A simple idea made with patience, creativity, and genuine love for the ",
    },
    {
      id: 21,
      title: "MVP Journey ",
      artist: "@defiMVP",
      category: "Handmade art",
      image:
        art21,

      description:
        "Am I trying hard enough? Be honest👀 ",
    },
    {
      id: 22,
      title: "V1 was solid ",
      artist: "@AnkonTonko",
      category: "Handmade art",
      image:
        art22,

      description:
        "Here's the architecture that makes automated, trustless yield actually work ",
    },
     {
      id: 23,
      title: "𝗠𝗼𝘀𝘁 𝗗𝗲𝗙𝗶 𝘆𝗶𝗲𝗹𝗱 ",
      artist: "@pinku_neel71449",
      category: "Handmade art",
      image:
        art23,

      description:
        "Users rotate across protocols, compare APYs and constantly...... ",
    },
    {
      id: 24,
      title: "Concrete Fan Art",
      artist: "@BHero461997",
      category: "Handmade art",
      image:art24,

      description:
        "his time I went with a simple style ...... ",
    },
    {
      id: 25,
      title: "Moai sits quietly",
      artist: "@MrSea25",
      category: "Handmade art",
      image:art25,

      description:
        "A person's success doesn't come from rushing, but from calmness ",
    },
    {
      id: 26,
      title: "My journey so far",
      artist: "@JudebestO",
      category: "Handmade art",
      image:art26,

      description:
        "TThe hidden alpha in Concrete isn’t loud APY @ConcreteXYZ",
    },
    {
      id: 27,
      title: "Standing in the rain ",
      artist: "@brianvn99",
      category: "Handmade art",
      image:art27,

      description:
        "The best way to show love is providing a foundation that never shakes",
    },
    {
      id: 28,
      title: " Smiling so big on the track  ",
      artist: "@brianvn99",
      category: "Handmade art",
      image:art28,

      description:
        "Is Moai waking up early on the weekend just for 'cardio' ... or to see someone?",
    },
    {
      id: 29,
      title: " Concrete Is Building the Infrastructure  ",
      artist: "@JamesJa557",
      category: "Handmade art",
      image:art29,

      description:
        "Concrete Is Building the Infrastructure Layer DeFi Actually Needs",
    },
    {
      id: 30,
      title: "A Moai sitting quietly, locked in  ",
      artist: "@Yomnoo",
      category: "Handmade art",
      image:art30,

      description:
        "People inside Concrete aren’t just farming roles or posting randomly.",
    },
    {
      id: 31,
      title: "Built with patience ",
      artist: "@abdulbaqi59",
      category: "Digital art",
      image:art31,

      description:
        "While others sketch on paper I choose digital because real value is built onchain..",
    },
    {
      id: 32,
      title: "Moai statues  ",
      artist: "@HaridevR",
      category: "Handmade art",
      image:art32,

      description:
        "Moai statues protecting the concrete vault, handmade art...",
    },
    {
      id: 33,
      title: "Riding the wave  ",
      artist: "@Gameing",
      category: "Handmade art",
      image:art33,

      description:
        "Riding the wave, just like how we move in DeFi,Not chasing yield, letting the system execute.",
    },
     {
      id: 34,
      title: "On a quiet tropical shore  ",
      artist: "@Chathura_mcq",
      category: "Handmade art",
      image:art34,

      description:
        "What was once ancient stone now moves with a new vision .",
    },
     {
      id: 35,
      title: "The golden Concrete “C”  ",
      artist: "@RehanKhanSafi",
      category: "Handmade art",
      image:art36,

      description:
        "The golden Concrete “C” placed on the head symbolizes focus .",
    },
    
     {
      id: 36,
      title: "Everyone talks about making DeFi easier. ",
      artist: "@oxdulon",
      category: "Handmade art",
      image:art36,

      description:
        "The projects that win long term usually aren’t the loudest .",
    },


  ]

  return (
    <main className="min-h-screen bg-black text-yellow-400 overflow-hidden relative scroll-smooth">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,rgba(250,204,21,0.18),transparent_60%)] pointer-events-none" />

      <section className="relative py-28 px-6 text-center">
        <div className="relative z-10">
          <p className="uppercase tracking-[0.4em] text-yellow-300 mb-6">
            Community Art Museum
          </p>

          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight">
            CONCRETE CANVAS 🗿
          </h1>

          <p className="text-yellow-100 text-xl max-w-4xl mx-auto leading-relaxed mb-12">
            A living gallery of handmade community art inspired by the culture,
            creativity, and vision of Concrete.
          </p>

          <button
            onClick={() => {
              setShowGallery(true)
              setTimeout(() => {
                document
                  .getElementById("gallery-section")
                  ?.scrollIntoView({ behavior: "smooth" })
              }, 100)
            }}
            className="px-10 py-5 rounded-2xl bg-yellow-400 text-black font-black text-xl hover:scale-105 transition-all shadow-[0_0_40px_rgba(250,204,21,0.45)]"
          >
            Explore Gallery
          </button>
        </div>
      </section>

      {showGallery && (
        <section id="gallery-section" className="px-6 pb-24">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-5xl font-black">
                FEATURED CREATIONS ✨
              </h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-10">
              {artworks.map((art) => (
                <div
                  key={art.id}
                  className="group bg-zinc-950 border border-yellow-400/10 rounded-[30px] overflow-hidden shadow-[0_0_40px_rgba(250,204,21,0.08)] hover:-translate-y-2 transition-all duration-300"
                >
                  <div className="overflow-hidden">
                    <img
                      src={art.image}
                      alt={art.title}
                      className="w-full h-[420px] object-cover group-hover:scale-105 transition-all duration-700"
                    />
                  </div>

                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm uppercase tracking-widest text-yellow-300">
                        {art.category}
                      </span>
                    </div>

                    <h3 className="text-3xl font-black mb-4">
                      {art.title}
                    </h3>

                    <p className="text-yellow-100/80 leading-relaxed mb-8">
                      {art.description}
                    </p>

                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm text-yellow-100/50">
                          Artist Spotlight
                        </p>

                        <p className="font-bold text-lg">
                          {art.artist}
                        </p>
                      </div>

                      <button
                        onClick={() => setSelectedArt(art)}
                        className="px-6 py-3 rounded-2xl bg-yellow-400 text-black font-black hover:scale-105 transition-all shadow-[0_0_30px_rgba(250,204,21,0.4)]"
                      >
                        View Artwork
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {selectedArt && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-6">
          <div className="max-w-5xl w-full bg-zinc-950 border border-yellow-400/20 rounded-[30px] overflow-hidden relative shadow-[0_0_60px_rgba(250,204,21,0.15)]">
            <button
              onClick={() => setSelectedArt(null)}
              className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-yellow-400 text-black text-2xl font-black hover:scale-110 transition-all"
            >
              ×
            </button>

            <div className="grid lg:grid-cols-2">
              <img
                src={selectedArt.image}
                alt={selectedArt.title}
                className="w-full h-full object-cover min-h-[500px]"
              />

              <div className="p-10 flex flex-col justify-center">
                <p className="uppercase tracking-[0.3em] text-yellow-300 mb-4">
                  {selectedArt.category}
                </p>

                <h2 className="text-5xl font-black mb-6">
                  {selectedArt.title}
                </h2>

                <p className="text-yellow-100/80 text-lg leading-relaxed mb-8">
                  {selectedArt.description}
                </p>

                <div className="border-t border-yellow-400/10 pt-6">
                  <p className="text-yellow-100/50 mb-2">
                    Featured Artist
                  </p>

                  <p className="text-2xl font-black">
                    {selectedArt.artist}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="px-6 pb-28">
        <div className="max-w-7xl mx-auto bg-zinc-950 border border-yellow-400/10 rounded-[40px] p-12 overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(250,204,21,0.12),transparent_45%)]" />

          <div className="relative z-10 grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="uppercase tracking-[0.3em] text-yellow-300 mb-5">
                Weekly Featured Artist
              </p>

              <h2 className="text-6xl font-black mb-8 leading-tight">
                Creativity
                <br />
                Built By Community
              </h2>

              <p className="text-yellow-100/80 text-lg leading-relaxed mb-10">
                Concrete Canvas exists to preserve and celebrate the artistic
                culture growing around the ecosystem.
              </p>

              <button
                onClick={() => {
                  setShowGallery(true)
                  setTimeout(() => {
                    document
                      .getElementById("gallery-section")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }, 100)
                }}
                className="px-8 py-4 rounded-2xl bg-yellow-400 text-black font-black hover:scale-105 transition-all shadow-[0_0_40px_rgba(250,204,21,0.45)]"
              >
                Explore Gallery
              </button>
            </div>

            <div className="relative">
              <img
                src={Homeart}
                className="rounded-[30px] h-[550px] w-full object-cover"
              />

              <div className="absolute bottom-6 left-6 right-6 bg-black/70 backdrop-blur-xl border border-yellow-400/20 rounded-2xl p-6">
                <p className="text-sm uppercase tracking-widest text-yellow-300 mb-2">
                  Featured Creation
                </p>

                <h3 className="text-3xl font-black mb-2">
                  The Concrete Vision
                </h3>

                <p className="text-yellow-100/70">
                  Handmade digital artwork inspired by the future of structured
                  DeFi culture.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-yellow-400/10 py-12 text-center">
        <p className="text-yellow-100/70 text-lg">
          Concrete Canvas © 2026 By zolaree A permanent archive of community creativity.
        </p>
      </footer>
    </main>
  )
}
