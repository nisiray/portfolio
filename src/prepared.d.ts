declare module 'prepared/SplitFlapText.jsx' {
  export default function SplitFlapText(props: {
    text: string; padTo: number; tileStyle: 'minimal'; loop: false; depth: number; gap: number
    tileRadius: number; textColor: string; flipsPerChar: number; flipDuration: number; stagger: number
    order: 'left'; initialDelay: number; charsetFor: (letter: string) => string
    onComplete?: (() => void) | undefined
  }): React.ReactElement
}
declare module 'prepared/TextType.jsx' {
  export default function TextType(props: {
    text: string; as: 'span'; typingSpeed: number; initialDelay: number
    loop: false; showCursor: false; onSentenceComplete: () => void
  }): React.ReactElement
}
declare module 'prepared/StarBorder.jsx' {
  export default function StarBorder(props: {
    as: 'span'; color: string; trailColor: string; borderColor: string; backgroundColor: string
    duration: number; radius: number; thickness: number; glow: number; trailLength: number
    theme: 'light' | 'dark'; clickPulse: false; hover: 'none'
  }): React.ReactElement
}
declare module 'prepared/Galaxy.jsx' {
  export default function Galaxy(props: {
    dpr: number; transparent: true; lightMode: true; starColors: string[]; layers: number
    starSpeed: number; density: number; glowIntensity: number; starSize: number; opacity: number
    flareIntensity: number; rotationSpeed: number; twinkleIntensity: number
    mouseInteraction: true; mouseRepulsion: true; repulsionStrength: number; clickWarp: false; intro: false
  }): React.ReactElement
}
declare module 'prepared/DitherVeil.jsx' {
  export default function DitherVeil(props: {
    src: HTMLImageElement; fit: 'contain'; palette: 'rgb'; levels: number; pattern: 'bayer'
    pixelSize: number; startPoint: React.RefObject<{ x: number; y: number }>
    revealRadius: number; linger: number; inkColor: string; paperColor: string; clickBurst: false
  }): React.ReactElement
}
