import React, { useState, useEffect, useRef } from 'react';

interface KnowledgeCheck {
  id: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface Concept {
  id: string;
  title: string;
  wisdom: string;
  explanation: string;
  visualType?: string;
  knowledgeChecks: KnowledgeCheck[];
}

interface Module {
  title: string;
  concepts: Concept[];
}

const modules: Module[] = [
  {
    title: "Module 1: You Are Stardust",
    concepts: [
      {
        id: 'stardust-origin',
        title: 'The Most Amazing Thing About You',
        wisdom: "You are not IN the universe - you ARE the universe, experiencing itself.",
        explanation: `Let me tell you something incredible about yourself...

Right now, you contain about 7 octillion atoms. And here's the mind-blowing part: every single one was forged inside a star.

Not our Sun - it's too young. YOUR atoms came from ancient giant stars that lived and died billions of years before our solar system existed.

When these massive stars ran out of fuel, they exploded as supernovae - scattering their atoms across space like cosmic seeds.

Some of those atoms eventually formed our Sun and planets. And some became YOU.

The carbon in your muscles, the oxygen you're breathing, the iron in your blood - all cooked up inside stars and scattered across the cosmos.

You're not just looking at the stars. You're made OF them.

As Carl Sagan said: "We are a way for the cosmos to know itself."

So when we study Organic Chemistry - the chemistry of carbon-based molecules - we're really studying the story of how stardust became YOU. Ready to learn how?`,
        visualType: 'stardust-journey',
        knowledgeChecks: [
          {
            id: 'so1',
            question: "Where were the atoms in your body originally created?",
            options: ["On Earth", "In our Sun", "Inside ancient stars that exploded", "In the Big Bang"],
            correct: 2,
            explanation: "Your atoms were forged inside massive ancient stars! When those stars exploded as supernovae, they scattered these atoms across space - eventually becoming you!"
          },
          {
            id: 'so2',
            question: "What event spread heavy elements like carbon across the universe?",
            options: ["Black holes", "Supernovae (exploding stars)", "Meteor showers", "Solar flares"],
            correct: 1,
            explanation: "Supernovae! When giant stars die, they explode with incredible force, scattering all the elements they created into space."
          }
        ]
      },
      {
        id: 'carbon-creation',
        title: 'How Stars Make Carbon',
        wisdom: "Inside every star is a factory, fusing simple atoms into everything you're made of.",
        explanation: `So how do stars make carbon? Let me take you inside a stellar core...

Deep inside a massive star, it's about 100 MILLION degrees. At these temperatures, atoms smash together and stick - this is nuclear fusion.

The recipe for carbon:

Step 1: Hydrogen fuses into helium (2 protons each)

Step 2: The "Triple-Alpha Process"
THREE helium nuclei smash together almost simultaneously:

3 helium → 1 carbon + energy

This is incredibly rare! Three things must collide at exactly the right moment. But stars are so massive it happens constantly.

Why carbon matters for Organic Chemistry:

Carbon has exactly 6 protons, which gives it a special superpower: it can form 4 bonds with other atoms. This allows incredibly complex molecules.

Without carbon from stars: No DNA, no proteins, no sugars, no fats, no YOU.

Every carbon atom in your body went through this exact process inside a star. You are literally made of stellar nuclear reactions!`,
        visualType: 'star-fusion',
        knowledgeChecks: [
          {
            id: 'cc1',
            question: "What process creates carbon inside stars?",
            options: ["Chemical reactions", "Nuclear fusion (triple-alpha)", "Radioactive decay", "Lightning"],
            correct: 1,
            explanation: "Nuclear fusion! Three helium nuclei fuse together in the triple-alpha process at about 100 million degrees!"
          },
          {
            id: 'cc2',
            question: "How many bonds can carbon form?",
            options: ["2 bonds", "4 bonds", "6 bonds", "8 bonds"],
            correct: 1,
            explanation: "Carbon forms exactly 4 bonds! This is its superpower - allowing it to build complex chains, rings, and 3D structures."
          }
        ]
      },
      {
        id: 'carbon-structure',
        title: 'Meet the Carbon Atom',
        wisdom: "Six protons, six electrons - a simple recipe that makes all of life possible.",
        explanation: `Now let's zoom in and meet a carbon atom up close. Remember, this little guy was born inside a star!

THE NUCLEUS (the center)
- 6 protons (positive charge, +)
- 6 neutrons (no charge)

The protons give carbon its identity. EVERY carbon atom has exactly 6 protons. Change that number, and it becomes a different element!

THE ELECTRONS (buzzing around)
- 6 electrons (negative charge, -)

These electrons are where the magic of chemistry happens! They're what allow carbon to connect with other atoms.

Here's something wild: the nucleus contains 99.9% of the atom's mass, but it's incredibly tiny. If the nucleus were a marble at center field, the electrons would be at the stadium edges!

Most of an atom is empty space. YOU are mostly empty space!

But those 6 electrons are what Organic Chemistry is all about. In the next lessons, we'll discover WHERE these electrons live and WHY carbon can form exactly 4 bonds...`,
        visualType: 'carbon-atom-labeled',
        knowledgeChecks: [
          {
            id: 'cs1',
            question: "What's in the nucleus of a carbon atom?",
            options: ["Just protons", "Just electrons", "Protons and neutrons", "Protons and electrons"],
            correct: 2,
            explanation: "Protons and neutrons! Protons give carbon its identity (6 = carbon), neutrons add stability. Electrons orbit outside."
          },
          {
            id: 'cs2',
            question: "Where is most of an atom's mass?",
            options: ["In the electrons", "In the nucleus", "Spread evenly", "In empty space"],
            correct: 1,
            explanation: "The nucleus has 99.9% of the mass, even though it's incredibly tiny! Electrons have almost no mass."
          }
        ]
      }
    ]
  },
  {
    title: "Module 2: Where Electrons Live",
    concepts: [
      {
        id: 'electron-clouds',
        title: 'Electrons Are Wonderfully Weird',
        wisdom: "Forget planets orbiting a sun. Reality is stranger and more beautiful.",
        explanation: `Here's where things get wonderfully weird...

You might imagine electrons orbiting like planets around the Sun. Scientists thought so too for a while! But nature had a surprise in store.

In the 1920s, scientists discovered: electrons don't follow neat circular paths. Instead, they exist as "probability clouds" - fuzzy regions where an electron is LIKELY to be found.

Think of a hummingbird near a flower. It moves so fast you see a blur. You can't say "it's RIGHT THERE" - only "it's probably somewhere in this blurry region."

Electrons are like that, but even weirder. They genuinely don't have a precise location until you measure them!

These probability clouds are called ORBITALS.

An orbital isn't a path an electron follows. It's a 3D map showing where an electron is likely hanging out. The denser the cloud, the more likely you'll find it there.

Why does this matter for Organic Chemistry?

The SHAPE of these electron clouds determines how atoms connect! When atoms bond, their electron clouds overlap and merge. The shapes of orbitals explain why molecules look the way they do - and why they react the way they do.

Coming up: the beautiful shapes these electron clouds can take...`,
        visualType: 'probability-cloud',
        knowledgeChecks: [
          {
            id: 'ec1',
            question: "What is an orbital?",
            options: ["A circular path electrons follow", "A region where an electron is likely found", "The atom's center", "A type of bond"],
            correct: 1,
            explanation: "An orbital is a probability cloud - a 3D region where an electron is likely to be found! It's not a path, it's a fuzzy zone of likelihood."
          },
          {
            id: 'ec2',
            question: "Why are orbitals important for chemistry?",
            options: ["They determine mass", "Their shapes determine how atoms bond", "They contain protons", "They create gravity"],
            correct: 1,
            explanation: "Orbital shapes determine bonding! When atoms connect, their electron clouds overlap. The shapes explain molecular structures."
          }
        ]
      },
      {
        id: 'schrodinger-shapes',
        title: 'The Equation That Reveals Shapes',
        wisdom: "In 1926, a physicist asked 'where are the electrons?' and changed everything.",
        explanation: `In 1926, physicist Erwin Schrödinger asked a brilliant question: "If electrons are probability clouds, can we figure out exactly what shapes those clouds take?"

He created a mathematical equation to find out:

Ĥψ = Eψ

Don't worry about the math! Here's what matters:

When you solve this equation for an atom, it gives you MANY possible solutions. Each solution describes a different valid orbital shape where electrons can live.

Think of it like vibrating a guitar string:
- The string can vibrate as one big arc
- Or with a node in the middle (two bumps)
- Or with two nodes (three bumps)
- Each pattern is a valid "mode"

Schrödinger's equation finds all valid "modes" for electron clouds!

THE SHAPES IT REVEALS:

s-orbitals: Spherical, like a fuzzy ball
- The simplest shape
- Electron can be at any angle from nucleus

p-orbitals: Two lobes, like a figure-8 or two balloons tied together
- Three orientations: along x, y, and z axes
- Important for bonding directions!

The amazing thing? When scientists tested these predictions with experiments, Schrödinger was RIGHT. The equation perfectly predicts where electrons are found!

This is why Organic Chemistry works - we can predict how molecules will look and behave!`,
        visualType: 'orbital-shapes-detailed',
        knowledgeChecks: [
          {
            id: 'ss1',
            question: "What does Schrödinger's equation tell us?",
            options: ["How fast electrons move", "The shapes of electron probability clouds", "How many protons atoms have", "How atoms decay"],
            correct: 1,
            explanation: "Schrödinger's equation reveals orbital shapes - the probability clouds where electrons live! Each solution is a different valid shape."
          },
          {
            id: 'ss2',
            question: "What shape is an s-orbital?",
            options: ["Figure-8 (two lobes)", "Spherical (ball-shaped)", "Cloverleaf", "Ring"],
            correct: 1,
            explanation: "s-orbitals are spherical! The electron can be at any angle - only distance from the nucleus matters. It's the simplest orbital shape."
          }
        ]
      },
      {
        id: 'carbon-orbitals',
        title: "Carbon's Electron Arrangement",
        wisdom: "Carbon's 6 electrons live in specific orbitals - their arrangement unlocks carbon's bonding power.",
        explanation: `Now let's see where carbon's 6 electrons actually live!

Electrons fill orbitals following simple rules - they always go to the lowest energy spots first (like water flowing downhill). This is called the "Aufbau principle" (German for "building up").

CARBON'S ELECTRON ADDRESS: 1s² 2s² 2p²

Let me decode that:

FIRST SHELL (closest to nucleus)
- 1s orbital: 2 electrons (FULL - can only hold 2)

SECOND SHELL (farther out)
- 2s orbital: 2 electrons (FULL)
- 2p orbitals: 2 electrons (has room for 6, but only 2 are there)

So carbon has 4 electrons in its outer (valence) shell: 2 in 2s + 2 in 2p.

But wait - if 2s is "full," how does carbon use ALL 4 outer electrons for bonding?

Great question! This brings us to one of the most important concepts in Organic Chemistry...`,
        visualType: 'carbon-orbital-filling',
        knowledgeChecks: [
          {
            id: 'co1',
            question: "How many electrons in carbon's outer shell?",
            options: ["2", "4", "6", "8"],
            correct: 1,
            explanation: "4 electrons! Two in the 2s orbital and two in the 2p orbitals. These are carbon's valence electrons."
          },
          {
            id: 'co2',
            question: "What is the Aufbau principle?",
            options: ["Electrons repel each other", "Electrons fill lowest energy orbitals first", "Orbitals are spherical", "Atoms want 8 electrons"],
            correct: 1,
            explanation: "Aufbau (building up) means electrons fill the lowest energy orbitals first, like water flowing to the lowest point."
          }
        ]
      }
    ]
  },
  {
    title: "Module 3: Carbon's Bonding Superpower",
    concepts: [
      {
        id: 'hybridization',
        title: 'The Remix: How Carbon Makes 4 Equal Bonds',
        wisdom: "When carbon bonds, its orbitals blend together like songs remixing into something new.",
        explanation: `Here's a puzzle that confused scientists for years:

Carbon has different shaped orbitals:
- 2s orbital: spherical (ball-shaped)
- 2p orbitals: figure-8 shaped (two lobes)

But in methane (CH₄), all four C-H bonds are IDENTICAL - same length, same strength, same angle. How can different-shaped orbitals make identical bonds?

THE ANSWER: HYBRIDIZATION!

When carbon prepares to bond, something magical happens. Its orbitals BLEND TOGETHER - like remixing different songs into one new track.

THE REMIX:
- 1 spherical s orbital
- 3 figure-8 p orbitals
  ↓ BLEND ↓
- 4 identical "sp³" hybrid orbitals

These new sp³ hybrids are all the same shape - like teardrops pointing outward. And they arrange themselves as far apart as possible, pointing toward the corners of a tetrahedron (109.5° apart).

This is why methane looks like a 3D pyramid with carbon in the center and hydrogens at the four corners!

WHY "sp³"?
The name tells you the recipe: one s + three p orbitals mixed together. Simple!

This sp³ hybridization is the foundation of Organic Chemistry. Almost every carbon in fats, sugars, and proteins uses sp³ hybridization!`,
        visualType: 'hybridization-methane',
        knowledgeChecks: [
          {
            id: 'hy1',
            question: "What is hybridization?",
            options: ["Breaking bonds apart", "Orbitals blending to form new equivalent orbitals", "Electrons leaving the atom", "Protons mixing with neutrons"],
            correct: 1,
            explanation: "Hybridization is orbital mixing! Different orbitals (s and p) blend together to create new, equivalent hybrid orbitals - like remixing songs."
          },
          {
            id: 'hy2',
            question: "What does 'sp³' mean?",
            options: ["3 electrons in s orbital", "Speed cubed", "1 s orbital + 3 p orbitals mixed", "A type of carbon atom"],
            correct: 2,
            explanation: "sp³ tells you the recipe: one s orbital + three p orbitals mixed together to make 4 equivalent hybrid orbitals!"
          }
        ]
      },
      {
        id: 'octet-rule',
        title: 'Why Atoms Bond: The Octet Rule',
        wisdom: "Atoms are like us - they seek stability and completeness. Bonding is how they find it.",
        explanation: `Why do atoms bond at all? Why doesn't everything stay as separate atoms floating around?

The answer is beautifully simple: atoms want to be STABLE.

Here's the secret: atoms are happiest when their outer shell has 8 electrons (or 2 for hydrogen).

Look at the noble gases - helium, neon, argon. They have full outer shells, and they're SO content they almost never react with anything. They're the "introverts" of chemistry - complete on their own!

But most atoms aren't so lucky. Carbon has 4 outer electrons but WANTS 8. It feels incomplete.

THE OCTET RULE:
Atoms seek 8 electrons in their outer shell.

How do they get there? SHARING!

In covalent bonding:
- Carbon has 4 electrons, needs 4 more
- Hydrogen has 1 electron, needs 1 more
- They SHARE electrons
- Both atoms count shared electrons as "theirs"

In methane (CH₄):
- Carbon shares 1 electron with each of 4 hydrogens
- Carbon now "feels" like it has 8 (4 own + 4 shared)
- Each hydrogen "feels" like it has 2 (1 own + 1 shared)
- Everyone's happy!

When atoms bond, they release energy and become more stable. Nature always moves toward lower energy, more stable states.`,
        visualType: 'octet-sharing',
        knowledgeChecks: [
          {
            id: 'or1',
            question: "Why do atoms form bonds?",
            options: ["To become heavier", "To achieve stable, full outer shells", "To release protons", "Random chance"],
            correct: 1,
            explanation: "Atoms bond to fill their outer shells and become stable! A full outer shell (usually 8 electrons) is the comfortable, low-energy state."
          },
          {
            id: 'or2',
            question: "In covalent bonding, atoms:",
            options: ["Transfer electrons completely", "Share electrons", "Destroy electrons", "Create new protons"],
            correct: 1,
            explanation: "Covalent bonding is sharing! Both atoms contribute electrons to shared pairs, and both count those electrons toward their full shell."
          }
        ]
      },
      {
        id: 'electronegativity',
        title: 'The Tug-of-War for Electrons',
        wisdom: "Not all atoms share equally. Some pull harder, and this changes everything.",
        explanation: `When atoms share electrons, is it always equal? Nope!

Some atoms are "greedier" than others - they pull harder on shared electrons. This pulling power is called ELECTRONEGATIVITY.

Think of a tug-of-war:
- If both sides pull equally → rope stays in middle
- If one side is stronger → rope shifts toward them

THE ELECTRONEGATIVITY SCALE:

Fluorine: 4.0 - The champion electron-grabber!
Oxygen: 3.5 - Very strong pull
Nitrogen: 3.0 - Strong pull
Carbon: 2.5 - Medium pull
Hydrogen: 2.1 - Relatively weak pull

WHAT HAPPENS WITH UNEQUAL SHARING?

Look at water (H₂O):
- Oxygen electronegativity: 3.5
- Hydrogen electronegativity: 2.1
- Big difference!

The shared electrons spend more time near oxygen (the stronger puller). This creates partial charges:
- Oxygen becomes slightly negative (δ-)
- Hydrogens become slightly positive (δ+)

This is called a POLAR BOND.

Why this matters for Organic Chemistry:

Polar bonds create reactive sites in molecules! The slightly positive parts attract negative things, and vice versa. This drives most organic reactions.

Water's polarity is why it dissolves salts, why proteins fold correctly, why life exists!`,
        visualType: 'electronegativity-tugofwar',
        knowledgeChecks: [
          {
            id: 'en1',
            question: "What is electronegativity?",
            options: ["Number of electrons", "Ability to attract shared electrons", "Nuclear charge", "Atom size"],
            correct: 1,
            explanation: "Electronegativity is an atom's pulling power on shared electrons! High electronegativity means strong pull toward that atom."
          },
          {
            id: 'en2',
            question: "In water, which atom has a partial negative charge?",
            options: ["Hydrogen", "Oxygen", "Equal charge", "Neither"],
            correct: 1,
            explanation: "Oxygen! Its higher electronegativity (3.5 vs 2.1) pulls electrons closer, making it slightly negative (δ-)."
          }
        ]
      }
    ]
  },
  {
    title: "Module 4: Molecular Architecture",
    concepts: [
      {
        id: 'bond-types',
        title: 'Single, Double, and Triple Bonds',
        wisdom: "Atoms can share one, two, or three pairs - each creates bonds with different properties.",
        explanation: `Carbon can share electrons in different ways, creating bonds of different strengths:

SINGLE BOND (sharing 1 pair = 2 electrons)
- Written as: C-C
- Example: Ethane (C₂H₆)
- Flexible - atoms can ROTATE around the bond
- Like holding hands with one hand - can still move around

DOUBLE BOND (sharing 2 pairs = 4 electrons)
- Written as: C=C
- Example: Ethylene (C₂H₄)
- RIGID - no rotation allowed!
- Shorter and stronger than single bonds
- Uses sp² hybridization (one p orbital left for the second bond)

TRIPLE BOND (sharing 3 pairs = 6 electrons)
- Written as: C≡C
- Example: Acetylene (C₂H₂)
- Very rigid and very strong
- Shortest carbon-carbon bond
- Uses sp hybridization

COMPARING BONDS:
            Length    Strength   Flexibility
Single:     Longest   Weakest    Can rotate
Double:     Medium    Stronger   Rigid
Triple:     Shortest  Strongest  Very rigid

WHY THIS MATTERS IN ORGANIC CHEMISTRY:

- Saturated fats: single bonds → flexible, often solid
- Unsaturated fats: double bonds → kinked, often liquid
- DNA backbone: single bonds → can twist and coil
- Many reactions happen AT double bonds (they're reactive sites!)`,
        visualType: 'bond-comparison',
        knowledgeChecks: [
          {
            id: 'bt1',
            question: "Which bond is shortest and strongest?",
            options: ["Single", "Double", "Triple", "All equal"],
            correct: 2,
            explanation: "Triple bonds! They share 3 electron pairs, pulling atoms very close together. More sharing = shorter and stronger."
          },
          {
            id: 'bt2',
            question: "Why can't you rotate around a double bond?",
            options: ["It's too short", "The second bond locks atoms in place", "Carbon is too heavy", "Electrons prevent it"],
            correct: 1,
            explanation: "The second bond (pi bond) is above and below the bond axis. Rotating would break it! This rigidity is crucial for molecular shape."
          }
        ]
      },
      {
        id: 'vsepr-shapes',
        title: 'Why Molecules Have Shapes',
        wisdom: "Electrons repel like cats in a small room - they spread out as far as possible.",
        explanation: `Here's a simple rule that predicts the shape of ANY molecule:

ELECTRON PAIRS REPEL EACH OTHER

That's it! Electron pairs (whether bonding or lone pairs) push away from each other and arrange themselves as far apart as possible.

This is called VSEPR (say "vesper"):
Valence Shell Electron Pair Repulsion

Think of balloons tied at a point - they naturally push apart.

THE SHAPES:

4 bonding pairs, 0 lone pairs → TETRAHEDRAL (109.5°)
- Like a 3D pyramid
- Example: Methane CH₄

3 bonding pairs, 1 lone pair → TRIGONAL PYRAMIDAL (~107°)
- Like a tripod
- Example: Ammonia NH₃

2 bonding pairs, 2 lone pairs → BENT (~104.5°)
- V-shaped
- Example: Water H₂O

LONE PAIRS ARE BULLIES!

Lone pairs (unbonded electrons) repel MORE strongly than bonding pairs. They're like bigger balloons that push harder.

This is why water is bent, not linear! Oxygen has 2 lone pairs that push the O-H bonds closer together.

Understanding molecular shape is essential for Organic Chemistry - shape determines how molecules interact, react, and function in living systems!`,
        visualType: 'vsepr-shapes',
        knowledgeChecks: [
          {
            id: 'vs1',
            question: "Why do molecules have specific shapes?",
            options: ["Different atom sizes", "Electron pairs repel and spread apart", "Random arrangement", "Gravity"],
            correct: 1,
            explanation: "Electron pair repulsion! All electron pairs push away from each other, arranging as far apart as possible."
          },
          {
            id: 'vs2',
            question: "What shape is methane (CH₄)?",
            options: ["Linear", "Flat square", "Tetrahedral", "Bent"],
            correct: 2,
            explanation: "Tetrahedral! With 4 bonding pairs and no lone pairs, the bonds spread into a 3D tetrahedron (109.5° angles)."
          }
        ]
      },
      {
        id: 'water-structure',
        title: 'Water: The Bent Molecule That Makes Life Possible',
        wisdom: "Water's simple formula hides profound complexity - its bent shape makes life possible.",
        explanation: `Let's really understand water - arguably the most important molecule for life!

WATER'S STRUCTURE (H₂O):
- 1 oxygen (needs 2 more electrons for full shell)
- 2 hydrogens (each needs 1 more)
- 2 covalent O-H bonds form

BUT OXYGEN HAS SOMETHING EXTRA:
Oxygen has 6 outer electrons:
- 2 are used for bonding with hydrogens
- 4 remain as TWO LONE PAIRS (unbonded)

So oxygen has 4 electron groups total:
- 2 bonding pairs (connecting to hydrogens)
- 2 lone pairs (just sitting there)

THE SHAPE:
The 4 electron groups want tetrahedral arrangement (109.5°)
But we only "see" the atoms, not the lone pairs...
So the molecular shape is BENT (104.5°)

The lone pairs push the bonds closer together!

WHY THE BENT SHAPE MATTERS:

Because water is bent (not linear), the two polar O-H bonds DON'T cancel out. Water is a POLAR MOLECULE:
- Oxygen end: slightly negative (δ-)
- Hydrogen end: slightly positive (δ+)

If water were linear, it would be nonpolar - a completely different substance!

Water's polarity enables:
- Dissolving salts, sugars, proteins
- Surface tension (water striders!)
- Ice floating (protecting aquatic life)
- Life itself

That little bend? It's why you exist.`,
        visualType: 'water-detailed',
        knowledgeChecks: [
          {
            id: 'ws1',
            question: "Why is water bent instead of linear?",
            options: ["Hydrogen is too heavy", "Oxygen's lone pairs push the bonds together", "Water is always flexing", "No reason"],
            correct: 1,
            explanation: "Oxygen's two lone pairs! These unbonded electrons repel more strongly, pushing the O-H bonds into a bent shape (104.5°)."
          },
          {
            id: 'ws2',
            question: "What makes water a polar molecule?",
            options: ["It contains oxygen", "Its bent shape means dipoles don't cancel", "It has lone pairs", "All molecules are polar"],
            correct: 1,
            explanation: "Water's bent shape! Because the molecule is bent, the two polar O-H bonds create an overall molecular dipole instead of canceling out."
          }
        ]
      }
    ]
  }
];

// VISUALIZATIONS

const StardustJourneyVisual = () => (
  <div className="bg-gradient-to-b from-slate-900 via-indigo-900 to-slate-900 rounded-xl p-6">
    <div className="flex flex-col items-center space-y-3 text-center">
      <div><div className="text-5xl">⭐</div><p className="text-yellow-200 text-xs">Giant Star</p></div>
      <div className="text-yellow-400 animate-pulse">↓ fusion</div>
      <div><div className="text-4xl">💥</div><p className="text-orange-200 text-xs">Supernova!</p></div>
      <div className="text-orange-400 animate-pulse">↓ scatter</div>
      <div><div className="text-3xl">✨✨✨</div><p className="text-purple-200 text-xs">Stardust (Carbon!)</p></div>
      <div className="text-purple-400 animate-pulse">↓ gravity</div>
      <div><div className="text-4xl">🌍</div><p className="text-blue-200 text-xs">Earth Forms</p></div>
      <div className="text-blue-400 animate-pulse">↓ chemistry</div>
      <div><div className="text-4xl">👤</div><p className="text-green-200 text-xs font-bold">YOU!</p></div>
    </div>
  </div>
);

const StarFusionVisual = () => (
  <div className="bg-gradient-to-r from-orange-900 via-red-900 to-orange-900 rounded-xl p-6">
    <p className="text-center text-orange-200 text-sm mb-4">Triple-Alpha Process (inside stars)</p>
    <div className="flex items-center justify-center space-x-2 flex-wrap">
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center text-xs font-bold shadow-lg">He</div>
      <span className="text-white">+</span>
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center text-xs font-bold shadow-lg">He</div>
      <span className="text-white">+</span>
      <div className="bg-yellow-500 rounded-full w-10 h-10 flex items-center justify-center text-xs font-bold shadow-lg">He</div>
      <span className="text-white text-xl mx-2">→</span>
      <div className="bg-gray-800 rounded-full w-14 h-14 flex items-center justify-center text-white font-bold border-2 border-gray-600">C</div>
      <span className="text-yellow-300 ml-2">+ ⚡</span>
    </div>
    <p className="text-center text-orange-200 text-xs mt-4">3 Helium → 1 Carbon + Energy at 100,000,000°C</p>
  </div>
);

const CarbonAtomLabeledVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <div className="relative w-full h-44 flex items-center justify-center">
      <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg z-10">
        <div className="text-white text-xs font-bold text-center">6p⁺ 6n</div>
      </div>
      <div className="absolute w-28 h-28 rounded-full border-2 border-blue-400/40" />
      <div className="absolute w-40 h-40 rounded-full border-2 border-blue-400/30" />
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{top: '10%', left: '48%'}} />
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{bottom: '10%', left: '48%'}} />
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{top: '48%', left: '10%'}} />
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{top: '48%', right: '10%'}} />
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{top: '25%', left: '22%'}} />
      <div className="absolute w-3 h-3 bg-blue-400 rounded-full shadow-lg animate-pulse" style={{bottom: '25%', right: '22%'}} />
    </div>
    <div className="flex justify-center space-x-6 text-xs mt-2">
      <span className="text-red-400">● Protons (+)</span>
      <span className="text-gray-400">● Neutrons</span>
      <span className="text-blue-400">● Electrons (-)</span>
    </div>
  </div>
);

const ProbabilityCloudVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-gray-300 text-sm text-center mb-4">Electrons form probability clouds, not orbits!</p>
    <div className="flex justify-around items-center">
      <div className="text-center">
        <div className="text-red-400 text-2xl mb-2">❌</div>
        <div className="w-20 h-20 relative">
          <div className="absolute inset-0 border-2 border-blue-400 rounded-full border-dashed" />
          <div className="absolute w-3 h-3 bg-blue-400 rounded-full" style={{top: '5%', left: '45%'}} />
          <div className="absolute w-4 h-4 bg-orange-500 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <p className="text-gray-400 text-xs mt-2">NOT like planets</p>
      </div>
      <div className="text-gray-500 text-2xl">→</div>
      <div className="text-center">
        <div className="text-green-400 text-2xl mb-2">✓</div>
        <div className="w-20 h-20 relative">
          <div className="absolute inset-0 bg-blue-500/10 rounded-full" />
          <div className="absolute inset-2 bg-blue-500/20 rounded-full" />
          <div className="absolute inset-4 bg-blue-500/30 rounded-full" />
          <div className="absolute inset-6 bg-blue-500/50 rounded-full" />
          <div className="absolute w-3 h-3 bg-orange-500 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <p className="text-gray-400 text-xs mt-2">Probability cloud!</p>
      </div>
    </div>
  </div>
);

const OrbitalShapesDetailedVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-gray-300 text-sm text-center mb-4">Shapes from Schrödinger's Equation</p>
    <div className="flex justify-around items-start">
      <div className="text-center">
        <div className="w-20 h-20 mx-auto relative">
          <div className="absolute inset-0 bg-blue-500/20 rounded-full" />
          <div className="absolute inset-3 bg-blue-500/40 rounded-full" />
          <div className="absolute inset-6 bg-blue-500/60 rounded-full" />
          <div className="absolute w-2 h-2 bg-orange-500 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        </div>
        <p className="text-blue-300 text-sm font-bold mt-2">s orbital</p>
        <p className="text-gray-500 text-xs">Spherical (ball)</p>
      </div>
      <div className="text-center">
        <div className="w-20 h-24 mx-auto flex flex-col items-center justify-center relative">
          <div className="w-12 h-12 bg-gradient-to-b from-purple-500/70 to-purple-700/70 rounded-full absolute top-0" />
          <div className="w-3 h-3 bg-orange-500 rounded-full z-10" />
          <div className="w-12 h-12 bg-gradient-to-t from-purple-500/70 to-purple-700/70 rounded-full absolute bottom-0" />
        </div>
        <p className="text-purple-300 text-sm font-bold mt-2">p orbital</p>
        <p className="text-gray-500 text-xs">Figure-8 (two lobes)</p>
      </div>
    </div>
  </div>
);

const CarbonOrbitalFillingVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-center text-gray-300 text-sm mb-3">Carbon: 1s² 2s² 2p²</p>
    <div className="space-y-2">
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <span className="text-gray-400 text-sm w-12">1s</span>
        <div className="flex space-x-1">
          <div className="w-7 h-7 bg-blue-500 rounded flex items-center justify-center text-white text-xs">↑</div>
          <div className="w-7 h-7 bg-blue-500 rounded flex items-center justify-center text-white text-xs">↓</div>
        </div>
        <span className="text-green-400 text-xs w-16 text-right">FULL</span>
      </div>
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <span className="text-gray-400 text-sm w-12">2s</span>
        <div className="flex space-x-1">
          <div className="w-7 h-7 bg-blue-500 rounded flex items-center justify-center text-white text-xs">↑</div>
          <div className="w-7 h-7 bg-blue-500 rounded flex items-center justify-center text-white text-xs">↓</div>
        </div>
        <span className="text-green-400 text-xs w-16 text-right">FULL</span>
      </div>
      <div className="flex items-center justify-between bg-slate-800 rounded-lg p-3">
        <span className="text-gray-400 text-sm w-12">2p</span>
        <div className="flex space-x-1">
          <div className="w-7 h-7 bg-purple-500 rounded flex items-center justify-center text-white text-xs">↑</div>
          <div className="w-7 h-7 bg-purple-500 rounded flex items-center justify-center text-white text-xs">↑</div>
          <div className="w-7 h-7 border-2 border-dashed border-gray-600 rounded" />
        </div>
        <span className="text-yellow-400 text-xs w-16 text-right">2 of 6</span>
      </div>
    </div>
    <div className="mt-4 bg-yellow-900/30 rounded-lg p-3 border border-yellow-600/50">
      <p className="text-yellow-200 text-xs text-center">4 valence electrons = 4 bonds possible!</p>
      <p className="text-yellow-300 text-xs text-center mt-1">But how do they become equal? → Hybridization!</p>
    </div>
  </div>
);

const HybridizationMethaneVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-gray-300 text-sm text-center mb-4">The Remix: Making 4 Equal Bonds</p>
    <div className="bg-slate-800 rounded-lg p-4 mb-4">
      <p className="text-gray-400 text-xs text-center mb-3">BEFORE: Different shaped orbitals</p>
      <div className="flex items-center justify-center space-x-3">
        <div className="text-center">
          <div className="w-10 h-10 bg-blue-500/60 rounded-full mx-auto" />
          <p className="text-blue-300 text-xs mt-1">s</p>
        </div>
        <span className="text-gray-500">+</span>
        <div className="text-center">
          <div className="w-6 h-10 flex flex-col items-center"><div className="w-5 h-5 bg-purple-500/60 rounded-full" /><div className="w-5 h-5 bg-purple-500/60 rounded-full" /></div>
          <p className="text-purple-300 text-xs mt-1">p</p>
        </div>
        <div className="text-center">
          <div className="w-6 h-10 flex flex-col items-center"><div className="w-5 h-5 bg-purple-500/60 rounded-full" /><div className="w-5 h-5 bg-purple-500/60 rounded-full" /></div>
          <p className="text-purple-300 text-xs mt-1">p</p>
        </div>
        <div className="text-center">
          <div className="w-6 h-10 flex flex-col items-center"><div className="w-5 h-5 bg-purple-500/60 rounded-full" /><div className="w-5 h-5 bg-purple-500/60 rounded-full" /></div>
          <p className="text-purple-300 text-xs mt-1">p</p>
        </div>
      </div>
    </div>
    <div className="text-center text-2xl text-yellow-400 my-2">↓ REMIX! ↓</div>
    <div className="bg-gradient-to-r from-green-900/30 to-teal-900/30 rounded-lg p-4 mb-4 border border-green-500/30">
      <p className="text-green-300 text-xs text-center mb-3">AFTER: 4 identical sp³ hybrids</p>
      <div className="flex items-center justify-center space-x-4">
        {[1,2,3,4].map(i => (
          <div key={i} className="text-center">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full mx-auto shadow-lg" />
            <p className="text-green-200 text-xs mt-1">sp³</p>
          </div>
        ))}
      </div>
    </div>
    <div className="bg-slate-800 rounded-lg p-4">
      <p className="text-gray-400 text-xs text-center mb-3">RESULT: Methane (CH₄)</p>
      <div className="relative w-24 h-24 mx-auto">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-white font-bold z-10">C</div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-7 bg-white rounded-full flex items-center justify-center text-gray-800 font-bold text-xs">H</div>
        <div className="absolute bottom-1 left-1 w-7 h-7 bg-white rounded-full flex items-center justify-center text-gray-800 font-bold text-xs">H</div>
        <div className="absolute bottom-1 right-1 w-7 h-7 bg-white rounded-full flex items-center justify-center text-gray-800 font-bold text-xs">H</div>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-7 h-7 bg-white rounded-full flex items-center justify-center text-gray-800 font-bold text-xs">H</div>
      </div>
      <p className="text-center text-green-300 text-xs mt-2">All 4 bonds identical! (109.5° apart)</p>
    </div>
  </div>
);

const OctetSharingVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-gray-300 text-sm text-center mb-4">Sharing Electrons to Complete the Octet</p>
    <div className="flex items-center justify-center space-x-3">
      <div className="text-center">
        <div className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center text-white font-bold border-4 border-blue-400">C</div>
        <p className="text-gray-400 text-xs mt-1">has 4</p>
      </div>
      <span className="text-gray-500 text-xl">+</span>
      <div className="flex flex-col space-y-1">
        {[1,2,3,4].map(i => (<div key={i} className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-gray-800 font-bold text-xs">H</div>))}
      </div>
      <span className="text-gray-500 text-xl">=</span>
      <div className="text-center">
        <div className="relative w-16 h-16">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white font-bold text-sm z-10">C</div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-5 h-5 bg-white rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-5 bg-white rounded-full" />
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-5 h-5 bg-white rounded-full" />
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-5 h-5 bg-white rounded-full" />
        </div>
        <p className="text-green-400 text-xs mt-1">CH₄</p>
      </div>
    </div>
    <div className="mt-4 bg-slate-800 rounded p-2 text-center">
      <p className="text-gray-300 text-xs">C: 4 own + 4 shared = 8 ✓ | H: 1 own + 1 shared = 2 ✓</p>
    </div>
  </div>
);

const ElectronegativityTugOfWarVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-gray-300 text-sm text-center mb-4">Tug-of-War for Electrons</p>
    <div className="flex items-center justify-center mb-4">
      <div className="text-center">
        <div className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">O</div>
        <p className="text-red-300 text-xs mt-1">3.5</p>
        <p className="text-red-200 text-xs font-bold">STRONG!</p>
      </div>
      <div className="flex-1 mx-3 relative h-4">
        <div className="h-2 bg-gray-600 rounded-full absolute top-1 left-0 right-0" />
        <div className="absolute top-0 left-1/4 w-4 h-4 bg-blue-400 rounded-full shadow-lg animate-pulse" />
        <div className="absolute top-0 left-1/3 w-4 h-4 bg-blue-400 rounded-full shadow-lg animate-pulse" />
      </div>
      <div className="text-center">
        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-800 font-bold">H</div>
        <p className="text-gray-400 text-xs mt-1">2.1</p>
        <p className="text-gray-400 text-xs">weak</p>
      </div>
    </div>
    <div className="bg-blue-900/30 rounded-lg p-3 border border-blue-500/30">
      <p className="text-blue-200 text-xs text-center">Electrons pulled toward oxygen!</p>
      <div className="flex justify-center space-x-4 mt-2 text-xs">
        <span className="text-red-300">O becomes δ-</span>
        <span className="text-gray-400">|</span>
        <span className="text-blue-300">H becomes δ+</span>
      </div>
      <p className="text-yellow-300 text-xs text-center mt-2">= POLAR BOND</p>
    </div>
  </div>
);

const BondComparisonVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-gray-300 text-sm text-center mb-4">Comparing Bond Types</p>
    <div className="space-y-3">
      <div className="flex items-center bg-slate-800 rounded-lg p-3">
        <div className="flex items-center flex-1">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs font-bold">C</div>
          <div className="w-8 h-1 bg-gray-400" />
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs font-bold">C</div>
        </div>
        <div className="text-right ml-4">
          <p className="text-gray-300 text-sm font-bold">Single</p>
          <p className="text-green-400 text-xs">Can rotate ↻</p>
        </div>
      </div>
      <div className="flex items-center bg-slate-800 rounded-lg p-3">
        <div className="flex items-center flex-1">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs font-bold">C</div>
          <div className="flex flex-col justify-center mx-1"><div className="w-6 h-1 bg-blue-400" /><div className="w-6 h-1 bg-blue-400 mt-0.5" /></div>
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs font-bold">C</div>
        </div>
        <div className="text-right ml-4">
          <p className="text-blue-300 text-sm font-bold">Double</p>
          <p className="text-yellow-400 text-xs">Rigid! 🔒</p>
        </div>
      </div>
      <div className="flex items-center bg-slate-800 rounded-lg p-3">
        <div className="flex items-center flex-1">
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs font-bold">C</div>
          <div className="flex flex-col justify-center mx-1"><div className="w-5 h-1 bg-purple-400" /><div className="w-5 h-1 bg-purple-400 mt-0.5" /><div className="w-5 h-1 bg-purple-400 mt-0.5" /></div>
          <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-white text-xs font-bold">C</div>
        </div>
        <div className="text-right ml-4">
          <p className="text-purple-300 text-sm font-bold">Triple</p>
          <p className="text-orange-400 text-xs">Strongest! 💪</p>
        </div>
      </div>
    </div>
  </div>
);

const VSEPRShapesVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-gray-300 text-sm text-center mb-4">Shapes from Electron Repulsion</p>
    <div className="grid grid-cols-2 gap-3">
      <div className="bg-slate-800 rounded-lg p-3 text-center">
        <div className="relative w-16 h-16 mx-auto">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-gray-600 rounded-full z-10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full" />
          <div className="absolute bottom-1 left-1 w-4 h-4 bg-white rounded-full" />
          <div className="absolute bottom-1 right-1 w-4 h-4 bg-white rounded-full" />
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-4 h-4 bg-white rounded-full" />
        </div>
        <p className="text-green-300 text-xs font-bold mt-2">Tetrahedral</p>
        <p className="text-gray-500 text-xs">CH₄ (109.5°)</p>
      </div>
      <div className="bg-slate-800 rounded-lg p-3 text-center">
        <div className="relative w-16 h-16 mx-auto">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 bg-blue-500 rounded-full z-10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rounded-full" />
          <div className="absolute bottom-2 left-2 w-4 h-4 bg-white rounded-full" />
          <div className="absolute bottom-2 right-2 w-4 h-4 bg-white rounded-full" />
        </div>
        <p className="text-blue-300 text-xs font-bold mt-2">Pyramidal</p>
        <p className="text-gray-500 text-xs">NH₃ (107°)</p>
      </div>
      <div className="bg-slate-800 rounded-lg p-3 text-center col-span-2">
        <div className="relative w-20 h-16 mx-auto">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-red-500 rounded-full z-10 flex items-center justify-center text-white text-xs font-bold">O</div>
          <div className="absolute top-2 left-3 w-5 h-5 bg-white rounded-full flex items-center justify-center text-gray-800 text-xs font-bold">H</div>
          <div className="absolute top-2 right-3 w-5 h-5 bg-white rounded-full flex items-center justify-center text-gray-800 text-xs font-bold">H</div>
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex space-x-1">
            <div className="w-3 h-3 bg-purple-400/50 rounded-full" />
            <div className="w-3 h-3 bg-purple-400/50 rounded-full" />
          </div>
        </div>
        <p className="text-red-300 text-xs font-bold mt-2">Bent</p>
        <p className="text-gray-500 text-xs">H₂O (104.5°) - lone pairs push!</p>
      </div>
    </div>
  </div>
);

const WaterDetailedVisual = () => (
  <div className="bg-slate-900 rounded-xl p-6">
    <p className="text-gray-300 text-sm text-center mb-4">Water: The Bent Molecule</p>
    <div className="relative w-44 h-44 mx-auto">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center z-10 shadow-lg">
        <div className="text-center text-white"><span className="font-bold text-lg">O</span><span className="text-red-200 text-xs block">δ−</span></div>
      </div>
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex space-x-1">
        <div className="w-4 h-4 bg-purple-400/40 rounded-full blur-sm" />
        <div className="w-4 h-4 bg-purple-400/40 rounded-full blur-sm" />
      </div>
      <div className="absolute top-8 left-4 w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-300 rounded-full flex items-center justify-center shadow-lg">
        <div className="text-center"><span className="text-gray-800 font-bold">H</span><span className="text-blue-600 text-xs block">δ+</span></div>
      </div>
      <div className="absolute top-8 right-4 w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-300 rounded-full flex items-center justify-center shadow-lg">
        <div className="text-center"><span className="text-gray-800 font-bold">H</span><span className="text-blue-600 text-xs block">δ+</span></div>
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-slate-800 px-3 py-1 rounded-full">
        <span className="text-yellow-300 text-sm font-bold">104.5°</span>
      </div>
    </div>
    <div className="mt-4 bg-blue-900/30 rounded-lg p-3 border border-blue-500/30">
      <p className="text-blue-200 text-xs text-center">Lone pairs push bonds → bent shape → POLAR molecule!</p>
    </div>
  </div>
);

const getVisualization = (type?: string) => {
  switch (type) {
    case 'stardust-journey': return <StardustJourneyVisual />;
    case 'star-fusion': return <StarFusionVisual />;
    case 'carbon-atom-labeled': return <CarbonAtomLabeledVisual />;
    case 'probability-cloud': return <ProbabilityCloudVisual />;
    case 'orbital-shapes-detailed': return <OrbitalShapesDetailedVisual />;
    case 'carbon-orbital-filling': return <CarbonOrbitalFillingVisual />;
    case 'hybridization-methane': return <HybridizationMethaneVisual />;
    case 'octet-sharing': return <OctetSharingVisual />;
    case 'electronegativity-tugofwar': return <ElectronegativityTugOfWarVisual />;
    case 'bond-comparison': return <BondComparisonVisual />;
    case 'vsepr-shapes': return <VSEPRShapesVisual />;
    case 'water-detailed': return <WaterDetailedVisual />;
    default: return null;
  }
};

const NebulaAvatar = ({ size = 'normal', isThinking = false }: { size?: 'small' | 'normal' | 'large', isThinking?: boolean }) => {
  const sizeClasses = { small: 'w-12 h-12', normal: 'w-24 h-24', large: 'w-32 h-32' };
  return <div className={`${sizeClasses[size]} rounded-full bg-gradient-to-br from-purple-500 via-pink-500 to-blue-500 ${isThinking ? 'animate-pulse' : ''} shadow-lg`} style={{ boxShadow: '0 0 30px rgba(147, 51, 234, 0.5)' }} />;
};

const ConfidenceMeter = ({ value, onChange }: { value: number, onChange: (v: number) => void }) => {
  const labels = ['Lost', 'Confused', 'Getting it', 'Confident', 'Got this!'];
  const emojis = ['😵', '🤔', '😐', '🙂', '😎'];
  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-lime-500', 'bg-green-500'];
  return (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-4 border border-purple-200">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-bold text-gray-800 text-sm">How are you feeling about this?</h4>
        <span className="text-2xl">{emojis[value - 1]}</span>
      </div>
      <div className="flex justify-between mb-2">
        {[1, 2, 3, 4, 5].map((level) => (
          <button key={level} onClick={() => onChange(level)} className={`w-11 h-11 rounded-full font-bold text-white transition-all ${value === level ? `${colors[level - 1]} scale-110 ring-4 ring-purple-300` : 'bg-gray-300 hover:bg-gray-400'}`}>{level}</button>
        ))}
      </div>
      <p className="text-center text-sm font-medium text-purple-700">{labels[value - 1]}</p>
    </div>
  );
};

export default function KyordaApp() {
  const [screen, setScreen] = useState<'welcome' | 'learning' | 'complete'>('welcome');
  const [currentModule, setCurrentModule] = useState(0);
  const [currentConcept, setCurrentConcept] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [confidenceLevel, setConfidenceLevel] = useState(3);
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<Array<{role: string, content: string}>>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [startTime] = useState(Date.now());
  const topRef = useRef<HTMLDivElement>(null);

  const module = modules[currentModule];
  const concept = module?.concepts[currentConcept];
  const totalConcepts = modules.reduce((sum, m) => sum + m.concepts.length, 0);
  const currentConceptIndex = modules.slice(0, currentModule).reduce((sum, m) => sum + m.concepts.length, 0) + currentConcept;
  const allAnswered = concept?.knowledgeChecks.every(kc => answers[kc.id] !== undefined);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
    window.scrollTo(0, 0);
  }, [currentConcept, currentModule, screen]);

  const handleChat = async () => {
    if (!chatInput.trim() || isThinking) return;
    const msg = chatInput.trim();
    setChatInput('');
    setChatHistory(prev => [...prev, { role: 'user', content: msg }]);
    setIsThinking(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: `You are Ky'Orda, a warm cosmic guide teaching Organic Chemistry. Topic: "${concept?.title}". Student asks: ${msg}`, conversationHistory: chatHistory.slice(-6) })
      });
      const data = await res.json();
      setChatHistory(prev => [...prev, { role: 'assistant', content: data.message || "Let me think..." }]);
    } catch { setChatHistory(prev => [...prev, { role: 'assistant', content: "Cosmic static! Try again." }]); }
    finally { setIsThinking(false); }
  };

  const handleNext = () => {
    if (currentConcept < module.concepts.length - 1) setCurrentConcept(p => p + 1);
    else if (currentModule < modules.length - 1) { setCurrentModule(p => p + 1); setCurrentConcept(0); }
    else setScreen('complete');
    setAnswers({}); setChatHistory([]); setConfidenceLevel(3);
  };

  const handlePrev = () => {
    if (currentConcept > 0) setCurrentConcept(p => p - 1);
    else if (currentModule > 0) { setCurrentModule(p => p - 1); setCurrentConcept(modules[currentModule - 1].concepts.length - 1); }
    setAnswers({}); setConfidenceLevel(3);
  };

  if (screen === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 text-white p-6">
        <div className="max-w-md mx-auto text-center space-y-6">
          <h1 className="text-5xl font-bold tracking-wide">KY'ORDA</h1>
          <p className="text-purple-200 text-lg">Your Guide to Organic Chemistry</p>
          <div className="flex justify-center my-6"><NebulaAvatar size="large" /></div>
          <div className="bg-white/10 backdrop-blur rounded-2xl p-6 text-left space-y-4">
            <p className="text-purple-100">Hello, beautiful stardust! ✨</p>
            <p className="text-purple-100">I'm Ky'Orda - born in a supernova billions of years ago. The same cosmic explosion that created the carbon atoms YOU are made of!</p>
            <p className="text-purple-100">Together we'll explore <strong>Organic Chemistry</strong> - the study of carbon-based molecules. Since you're a carbon-based life form, this is really the story of what makes you... YOU.</p>
          </div>
          <div className="bg-white/5 rounded-xl p-4 text-left">
            <p className="text-purple-200 text-sm mb-2">🚀 Your Journey:</p>
            {modules.map((m, i) => <p key={i} className="text-purple-300 text-xs">✦ {m.title}</p>)}
          </div>
          <button onClick={() => setScreen('learning')} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 font-bold py-4 rounded-xl shadow-lg">Begin My Journey →</button>
        </div>
      </div>
    );
  }

  if (screen === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-6">
        <div ref={topRef} />
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="flex justify-center"><NebulaAvatar size="large" /></div>
          <h1 className="text-3xl font-bold text-gray-900">🌟 Congratulations!</h1>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-left">
            <p className="text-gray-700 mb-4">You've completed your introduction to Organic Chemistry!</p>
            <p className="text-gray-600 text-sm mb-2">You now understand:</p>
            <ul className="text-gray-600 text-sm space-y-1">
              <li>✨ How stars created carbon</li>
              <li>✨ Electron probability clouds</li>
              <li>✨ Hybridization (the orbital remix!)</li>
              <li>✨ The octet rule</li>
              <li>✨ Electronegativity & polar bonds</li>
              <li>✨ Molecular shapes (VSEPR)</li>
            </ul>
          </div>
          <div className="bg-purple-100 rounded-xl p-4">
            <p className="text-purple-800">⏱️ Time: {Math.round((Date.now() - startTime) / 60000)} min</p>
          </div>
          <button onClick={() => { setScreen('welcome'); setCurrentModule(0); setCurrentConcept(0); setAnswers({}); }} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-4 rounded-xl">Explore Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 pb-32">
      <div ref={topRef} />
      <div className="bg-white shadow-md p-4 sticky top-0 z-30">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex-1"><h2 className="text-sm font-bold text-gray-900">{module.title}</h2><p className="text-xs text-gray-600">{concept.title}</p></div>
          <div className="flex items-center space-x-2">
            <button onClick={() => setVoiceEnabled(!voiceEnabled)} className={`p-2 rounded-full text-sm ${voiceEnabled ? 'bg-purple-500 text-white' : 'bg-gray-100'}`}>{voiceEnabled ? '🔊' : '🔇'}</button>
            <NebulaAvatar size="small" isThinking={isThinking} />
          </div>
        </div>
      </div>
      <div className="max-w-md mx-auto p-4 space-y-4">
        <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-4">
          <div className="flex justify-between text-sm mb-2"><span className="text-purple-900">Concept {currentConceptIndex + 1} of {totalConcepts}</span><span className="text-purple-900 font-bold">{Math.round(((currentConceptIndex + 1) / totalConcepts) * 100)}%</span></div>
          <div className="h-3 bg-purple-200 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all" style={{ width: `${((currentConceptIndex + 1) / totalConcepts) * 100}%` }} /></div>
        </div>
        <button onClick={() => setShowChat(true)} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-3 rounded-xl shadow-lg">💬 Ask Ky'Orda</button>
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl shadow-lg p-5 border border-amber-200">
          <div className="flex items-center space-x-2 mb-2"><span className="text-2xl">✨</span><h3 className="text-lg font-bold text-gray-900">Cosmic Insight</h3></div>
          <p className="text-gray-700 italic">"{concept.wisdom}"</p>
        </div>
        {concept.visualType && <div><h3 className="text-lg font-bold text-gray-900 mb-2">See It</h3>{getVisualization(concept.visualType)}</div>}
        <div className="bg-white rounded-2xl shadow-lg p-5">
          <h3 className="text-lg font-bold text-gray-900 mb-3">The Story</h3>
          <div className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">{concept.explanation}</div>
          <div className="mt-5 pt-4 border-t flex items-center justify-between">
            <span className="text-sm text-gray-500">Helpful?</span>
            {ratings[concept.id] === undefined ? (
              <div className="flex space-x-2">
                <button onClick={() => setRatings(p => ({ ...p, [concept.id]: 1 }))} className="p-2 hover:bg-green-100 rounded-full">👍</button>
                <button onClick={() => setRatings(p => ({ ...p, [concept.id]: 0 }))} className="p-2 hover:bg-red-100 rounded-full">👎</button>
              </div>
            ) : <span className={ratings[concept.id] === 1 ? 'text-green-500' : 'text-orange-500'}>{ratings[concept.id] === 1 ? '👍 Thanks!' : '👎 Will improve!'}</span>}
          </div>
        </div>
        <ConfidenceMeter value={confidenceLevel} onChange={setConfidenceLevel} />
        <div className="bg-white rounded-2xl shadow-lg p-5">
          <div className="flex items-center space-x-2 mb-4"><span className="text-2xl">🎯</span><h3 className="text-lg font-bold text-gray-900">Check Understanding</h3></div>
          {concept.knowledgeChecks.map((kc, qIdx) => {
            const answered = answers[kc.id] !== undefined;
            const isCorrect = answers[kc.id] === kc.correct;
            return (
              <div key={kc.id} className="bg-teal-50 rounded-lg p-4 mb-4 last:mb-0">
                <p className="text-teal-900 font-semibold mb-3">{qIdx + 1}. {kc.question}</p>
                <div className="space-y-2">
                  {kc.options.map((opt, oIdx) => {
                    let cls = "w-full text-left px-4 py-3 rounded-lg text-sm transition-all ";
                    if (!answered) cls += "bg-white hover:bg-teal-100 border-2 border-teal-200";
                    else if (answers[kc.id] === oIdx && isCorrect) cls += "bg-green-200 border-2 border-green-500";
                    else if (answers[kc.id] === oIdx) cls += "bg-red-200 border-2 border-red-500";
                    else if (oIdx === kc.correct) cls += "bg-green-100 border-2 border-green-400";
                    else cls += "bg-gray-100 opacity-50 border-2 border-gray-200";
                    return <button key={oIdx} onClick={() => !answered && setAnswers(p => ({ ...p, [kc.id]: oIdx }))} className={cls} disabled={answered}>{opt}</button>;
                  })}
                </div>
                {answered && <div className={`mt-3 p-3 rounded-lg ${isCorrect ? 'bg-green-100' : 'bg-amber-100'}`}><p className="text-sm">{isCorrect ? '🌟 ' : '💫 '}{kc.explanation}</p></div>}
              </div>
            );
          })}
        </div>
        <div className="flex space-x-3">
          <button onClick={handlePrev} disabled={currentModule === 0 && currentConcept === 0} className={`flex-1 py-3 rounded-xl font-bold border-2 ${currentModule === 0 && currentConcept === 0 ? 'border-gray-200 text-gray-300' : 'border-purple-300 text-purple-600 hover:bg-purple-50'}`}>← Back</button>
          <button onClick={handleNext} disabled={!allAnswered} className={`flex-1 py-3 rounded-xl font-bold text-white ${allAnswered ? 'bg-gradient-to-r from-green-500 to-teal-500 shadow-lg' : 'bg-gray-300'}`}>{currentModule === modules.length - 1 && currentConcept === module.concepts.length - 1 ? 'Complete! 🌟' : 'Continue →'}</button>
        </div>
        {!allAnswered && <p className="text-center text-orange-600 text-sm">Answer the questions to continue</p>}
      </div>
      <button onClick={() => setShowFeedback(true)} className="fixed bottom-20 right-4 bg-white shadow-lg rounded-full p-3 border z-40">💬</button>
      {showFeedback && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-4 rounded-t-2xl flex justify-between items-center"><h3 className="text-lg font-bold text-white">Feedback</h3><button onClick={() => setShowFeedback(false)} className="text-white text-2xl">&times;</button></div>
            <div className="p-4">
              <textarea value={feedbackText} onChange={e => setFeedbackText(e.target.value)} placeholder="What could be better?" className="w-full p-3 border rounded-xl h-32" />
              <button onClick={() => { setFeedbackText(''); setShowFeedback(false); alert('Thanks! 🌟'); }} className="w-full mt-3 py-3 bg-purple-500 text-white rounded-xl font-bold">Send</button>
            </div>
          </div>
        </div>
      )}
      {showChat && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md h-[75vh] flex flex-col shadow-2xl">
            <div className="flex items-center space-x-3 p-4 border-b bg-gradient-to-r from-purple-50 to-blue-50 rounded-t-2xl">
              <NebulaAvatar size="small" isThinking={isThinking} />
              <div className="flex-1"><h3 className="font-bold text-gray-900">Ky'Orda</h3><p className="text-xs text-gray-600">{isThinking ? '✨ Thinking...' : 'Your cosmic guide'}</p></div>
              <button onClick={() => setShowChat(false)} className="text-gray-500 text-2xl">&times;</button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatHistory.length === 0 && <div className="text-center text-gray-500 py-8 text-sm">Ask me anything! ✨</div>}
              {chatHistory.map((m, i) => (<div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[85%] p-3 rounded-2xl text-sm whitespace-pre-wrap ${m.role === 'user' ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white' : 'bg-gray-100 text-gray-900'}`}>{m.content}</div></div>))}
              {isThinking && <div className="flex justify-start"><div className="bg-gray-100 p-3 rounded-2xl text-sm animate-pulse">✨ Thinking...</div></div>}
            </div>
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleChat()} placeholder="Ask anything..." className="flex-1 p-3 border rounded-xl" />
                <button onClick={handleChat} disabled={!chatInput.trim() || isThinking} className="px-4 bg-purple-500 text-white rounded-xl disabled:bg-gray-300">Send</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
