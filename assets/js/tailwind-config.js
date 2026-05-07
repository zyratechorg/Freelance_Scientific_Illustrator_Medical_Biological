tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#14B8A6',
        secondary: '#0F172A',
        accent: '#06B6D4',
        darkBg: '#020617',
        darkCard: '#0F172A',
        lightBg: '#F8FAFC',
        lightCard: '#FFFFFF',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        science: ['"IBM Plex Sans"', 'sans-serif']
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh-light': 'radial-gradient(at 40% 20%, hsla(175, 80%, 40%, 0.1) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189, 94%, 43%, 0.1) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(175, 80%, 40%, 0.1) 0px, transparent 50%)',
        'mesh-dark': 'radial-gradient(at 40% 20%, hsla(175, 80%, 40%, 0.15) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189, 94%, 43%, 0.15) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(175, 80%, 40%, 0.15) 0px, transparent 50%)'
      }
    }
  }
}
